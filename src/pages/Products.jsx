// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import {
//   Search,
//   ShoppingCart,
//   Star,
//   SlidersHorizontal,
//   X,
//   ChevronUp,
//   CheckCircle2, // 👈 Ajout de cette icône pour le message de succès
// } from "lucide-react";
// import { productsData } from "../data/products";
// import { useCurrency, useCart } from "../context/CartContext";

// /* ─────────────────────────────────────────────
//    COMPOSANT : Image avec placeholder + fallback
// ───────────────────────────────────────────── */
// function ProductImage({ src, alt }) {
//   const [status, setStatus] = useState("loading");

//   return (
//     <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-800">
//       <AnimatePresence>
//         {status === "loading" && (
//           <motion.div
//             key="shimmer"
//             initial={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="absolute inset-0 z-10"
//           >
//             <div className="w-full h-full bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {status !== "error" ? (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           onLoad={() => setStatus("loaded")}
//           onError={() => setStatus("error")}
//           className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
//             status === "loaded" ? "opacity-100" : "opacity-0"
//           }`}
//         />
//       ) : (
//         <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-800 text-zinc-600 gap-2">
//           <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//           </svg>
//           <span className="text-xs font-medium">Image indisponible</span>
//         </div>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    COMPOSANT : Skeleton d'une carte produit
// ───────────────────────────────────────────── */
// function ProductSkeleton() {
//   return (
//     <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
//       <div className="aspect-[4/5] bg-gradient-to-r from-zinc-800 via-zinc-700/60 to-zinc-800 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
//       <div className="p-4 space-y-3">
//         <div className="h-2.5 bg-zinc-800 rounded-full w-1/3 animate-pulse" />
//         <div className="h-3.5 bg-zinc-800 rounded-full w-4/5 animate-pulse" />
//         <div className="h-2.5 bg-zinc-800 rounded-full w-full animate-pulse" />
//         <div className="h-2.5 bg-zinc-800 rounded-full w-3/5 animate-pulse" />
//         <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
//           <div className="h-5 bg-zinc-800 rounded-full w-1/4 animate-pulse" />
//           <div className="h-8 w-8 bg-zinc-800 rounded-full animate-pulse" />
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    COMPOSANT PRINCIPAL : Products
// ───────────────────────────────────────────── */
// export default function Products() {
//   const { currency, exchangeRate } = useCurrency(); // On récupère le contexte de devise
//   const { addToCart } = useCart();

//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("Tous");
//   const [page, setPage] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [hasMore, setHasMore] = useState(true);
//   const [showScrollTop, setShowScrollTop] = useState(false);
//   const [showFilters, setShowFilters] = useState(false);
//   const [initialLoading, setInitialLoading] = useState(true);

//   // 👈 1. État local pour gérer le message de confirmation (Toast)
//   const [toast, setToast] = useState({ show: false, productName: "" });

//   const loadingRef = useRef(false);
//   const pageRef = useRef(1);
//   const observerRef = useRef(null);
//   const sentinelRef = useRef(null);

//   // 👈 2. Fonction centralisée pour ajouter au panier et déclencher la notification
//   const handleAddToCart = (product) => {
//     addToCart(product);
//     setToast({ show: true, productName: product.name });
//   };

//   // Fermer automatiquement le toast après 2.5 secondes
//   useEffect(() => {
//     if (toast.show) {
//       const timer = setTimeout(() => {
//         setToast({ show: false, productName: "" });
//       }, 2500);
//       return () => clearTimeout(timer);
//     }
//   }, [toast.show]);

//   const fetchProductsImages = useCallback(async (pageNumber, isLoadMore = false) => {
//     if (loadingRef.current) return;
//     loadingRef.current = true;
//     setLoading(true);
//     const PEXELS_API_KEY = "CPFrkSGXQ68s3IdQunl3YEiNTeUicnUkrXI3Y1HJ4clbq41xHxLCIWw1";
//     try {
//       const updatedProducts = await Promise.all(
//         productsData.map(async (product, index) => {
//           try {
//             const res = await fetch(
//               `https://api.pexels.com/v1/search?query=${encodeURIComponent(
//                 product.searchQuery
//               )}&per_page=10&page=${pageNumber}`,
//               { headers: { Authorization: PEXELS_API_KEY } }
//             );

//             if (!res.ok) throw new Error("Pexels error");

//             const data = await res.json();
//             const photos = data.photos ?? [];

//             const img = photos.length > 0 ? photos[index % photos.length].src.large : null;

//             return {
//               ...product,
//               id: `${product.id}__p${pageNumber}__i${index}`,
//               image: img,
//               price: isLoadMore ? +(product.price * (0.9 + Math.random() * 0.2)).toFixed(2) : product.price,
//               rating: isLoadMore ? +(4.2 + Math.random() * 0.8).toFixed(1) : product.rating,
//             };
//           } catch {
//             return {
//               ...product,
//               id: `${product.id}__p${pageNumber}__i${index}`,
//               image: null,
//               price: product.price,
//               rating: product.rating,
//             };
//           }
//         })
//       );

//       if (updatedProducts.length < productsData.length) setHasMore(false);

//       setProducts((prev) => (isLoadMore ? [...prev, ...updatedProducts] : updatedProducts));
//     } catch (error) {
//       console.error("Erreur fetch:", error);
//     } finally {
//       loadingRef.current = false;
//       setLoading(false);
//       setInitialLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProductsImages(1, false);
//   }, [fetchProductsImages]);

//   useEffect(() => {
//     if (!sentinelRef.current) return;

//     observerRef.current = new IntersectionObserver(
//       (entries) => {
//         const first = entries[0];
//         if (first.isIntersecting && !loadingRef.current && hasMore) {
//           const next = pageRef.current + 1;
//           pageRef.current = next;
//           setPage(next);
//           fetchProductsImages(next, true);
//         }
//       },
//       { rootMargin: "200px" }
//     );

//     observerRef.current.observe(sentinelRef.current);

//     return () => observerRef.current?.disconnect();
//   }, [fetchProductsImages, hasMore]);

//   useEffect(() => {
//     const handleScroll = () => setShowScrollTop(window.scrollY > 600);
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const filteredProducts = products.filter((p) => {
//     const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
//     const matchesCategory = selectedCategory === "Tous" || p.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const categories = ["Tous", "Cosmétiques", "Artisanat"];

//   return (
//     <>
//       <style>{`
//         @keyframes shimmer {
//           0%   { background-position: 200% 0; }
//           100% { background-position: -200% 0; }
//         }
//       `}</style>

//       <div className="bg-zinc-950 min-h-screen text-zinc-100 relative">
        
//         {/* ══════════════════════════════════
//             3. NOTIFICATION SYSTEM (TOAST)
//         ══════════════════════════════════ */}
//         <AnimatePresence>
//           {toast.show && (
//             <motion.div
//               initial={{ opacity: 0, y: -50, scale: 0.9 }}
//               animate={{ opacity: 1, y: 0, scale: 1 }}
//               exit={{ opacity: 0, y: -20, scale: 0.9 }}
//               transition={{ type: "spring", stiffness: 300, damping: 25 }}
//               className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 bg-zinc-900 border border-emerald-500/40 text-zinc-100 px-4 py-3 rounded-xl shadow-2xl shadow-emerald-500/10 min-w-[280px] sm:min-w-[340px]"
//             >
//               <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
//               <div className="flex-1 min-w-0">
//                 <p className="text-xs font-bold text-zinc-400">Ajouté au panier !</p>
//                 <p className="text-xs font-semibold text-white truncate">{toast.productName}</p>
//               </div>
//               <button 
//                 onClick={() => setToast({ show: false, productName: "" })}
//                 className="text-zinc-500 hover:text-white transition p-1"
//               >
//                 <X className="w-3.5 h-3.5" />
//               </button>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* HEADER */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-xl"
//         >
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
//             <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
//               <div>
//                 <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
//                   Afrilink <span className="text-cyan-400">Market</span>
//                 </h1>
//                 <p className="text-zinc-400 text-sm mt-1">
//                   {initialLoading
//                     ? "Chargement du catalogue…"
//                     : `${filteredProducts.length} produit${filteredProducts.length !== 1 ? "s" : ""} disponible${filteredProducts.length !== 1 ? "s" : ""}`}
//                 </p>
//               </div>

//               <button
//                 onClick={() => setShowFilters((v) => !v)}
//                 className="sm:hidden flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-semibold text-zinc-300"
//               >
//                 <SlidersHorizontal className="w-4 h-4" />
//                 Filtres
//                 {selectedCategory !== "Tous" && (
//                   <span className="bg-cyan-500 text-black text-xs font-black px-1.5 py-0.5 rounded-full">1</span>
//                 )}
//               </button>
//             </div>
//           </div>
//         </motion.div>

//         {/* FILTRES STICKY */}
//         <div className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
//             <div className="hidden sm:flex gap-4 items-center justify-between">
//               <div className="relative w-full max-w-sm">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
//                 <input
//                   type="text"
//                   placeholder="Rechercher un produit…"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="w-full pl-9 pr-10 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition placeholder-zinc-500"
//                 />
//                 {search && (
//                   <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition">
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>

//               <div className="flex gap-2 items-center flex-shrink-0">
//                 {categories.map((cat) => (
//                   <motion.button
//                     key={cat}
//                     onClick={() => setSelectedCategory(cat)}
//                     whileHover={{ scale: 1.04 }}
//                     whileTap={{ scale: 0.96 }}
//                     className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
//                       selectedCategory === cat
//                         ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
//                         : "bg-zinc-900 border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
//                     }`}
//                   >
//                     {cat}
//                   </motion.button>
//                 ))}
//               </div>
//             </div>

//             <div className="sm:hidden flex gap-2 items-center">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
//                 <input
//                   type="text"
//                   placeholder="Rechercher…"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="w-full pl-9 pr-10 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition placeholder-zinc-500"
//                 />
//                 {search && (
//                   <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500">
//                     <X className="w-3.5 h-3.5" />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <AnimatePresence>
//               {showFilters && (
//                 <motion.div
//                   initial={{ height: 0, opacity: 0 }}
//                   animate={{ height: "auto", opacity: 1 }}
//                   exit={{ height: 0, opacity: 0 }}
//                   transition={{ duration: 0.25 }}
//                   className="sm:hidden overflow-hidden"
//                 >
//                   <div className="flex gap-2 pt-3 pb-1">
//                     {categories.map((cat) => (
//                       <button
//                         key={cat}
//                         onClick={() => {
//                           setSelectedCategory(cat);
//                           setShowFilters(false);
//                         }}
//                         className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex-shrink-0 ${
//                           selectedCategory === cat
//                             ? "bg-cyan-500 text-black"
//                             : "bg-zinc-900 border border-zinc-700 text-zinc-400"
//                         }`}
//                       >
//                         {cat}
//                       </button>
//                     ))}
//                   </div>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </div>

//         {/* GRILLE PRODUITS */}
//         <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
//           {!initialLoading && filteredProducts.length === 0 && !loading && (
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               className="flex flex-col items-center justify-center py-24 text-center gap-4"
//             >
//               <div className="text-6xl">🔍</div>
//               <h3 className="text-xl font-bold text-zinc-200">Aucun produit trouvé</h3>
//               <p className="text-zinc-400 text-sm max-w-xs">Essayez de modifier votre recherche ou de changer de catégorie.</p>
//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setSelectedCategory("Tous");
//                 }}
//                 className="mt-2 px-5 py-2.5 bg-cyan-500 text-black font-bold text-sm rounded-xl hover:bg-cyan-400 transition"
//               >
//                 Réinitialiser les filtres
//               </button>
//             </motion.div>
//           )}

//           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 lg:gap-6">
//             {initialLoading && [...Array(8)].map((_, i) => <ProductSkeleton key={`init-sk-${i}`} />)}

//             <AnimatePresence mode="popLayout">
//               {filteredProducts.map((product, index) => (
//                 <motion.div
//                   key={product.id}
//                   layout
//                   initial={{ opacity: 0, y: 24, scale: 0.97 }}
//                   animate={{ opacity: 1, y: 0, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.95 }}
//                   transition={{
//                     duration: 0.35,
//                     delay: Math.min(index * 0.04, 0.3),
//                     ease: [0.22, 1, 0.36, 1],
//                   }}
//                   whileHover={{ y: -6, transition: { duration: 0.2 } }}
//                   className="group bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-cyan-500/10 hover:border-zinc-600 transition-colors"
//                 >
//                   <div className="relative overflow-hidden">
//                     <ProductImage src={product.image} alt={product.name} />

//                     <span className="absolute top-2 left-2 z-10 text-[10px] font-black px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-zinc-200 border border-zinc-600/50">
//                       {product.category}
//                     </span>

//                     {/* OVERLAY PANIER AU HOVER CORRIGÉ 👈 */}
//                     <motion.div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                       <motion.button
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         onClick={() => handleAddToCart(product)} // 👈 Connecté à la fonction globale maintenant !
//                         className="bg-cyan-500 p-3 rounded-full text-black shadow-xl shadow-cyan-500/30"
//                       >
//                         <ShoppingCart size={18} />
//                       </motion.button>
//                     </motion.div>
//                   </div>

//                   <div className="p-3 sm:p-4 flex flex-col gap-1.5">
//                     <div className="flex items-center gap-1 text-amber-400 text-xs">
//                       <Star className="w-3 h-3 fill-amber-400 flex-shrink-0" />
//                       <span className="font-semibold">{product.rating}</span>
//                       <span className="text-zinc-500 text-[10px]">({product.reviews})</span>
//                     </div>

//                     <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
//                       {product.name}
//                     </h3>

//                     <p className="hidden sm:block text-xs text-zinc-400 line-clamp-2 leading-relaxed">
//                       {product.description}
//                     </p>

//                     <div className="flex items-center justify-between pt-2 mt-auto border-t border-zinc-800/80">
//                       <span className="text-base sm:text-lg font-black text-white">
//                         {(product.price * exchangeRate).toLocaleString(undefined, {
//                           minimumFractionDigits: currency === "FCFA" ? 0 : 2,
//                           maximumFractionDigits: currency === "FCFA" ? 0 : 2,
//                         })}{" "}
//                         {currency}
//                       </span>

//                       {/* CTA PRINCIPAL CORRIGÉ 👈 */}
//                       <motion.button
//                         whileHover={{ scale: 1.08 }}
//                         whileTap={{ scale: 0.93 }}
//                         onClick={() => handleAddToCart(product)} // 👈 Modifié pour afficher le toast de succès
//                         className="bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/30 hover:border-cyan-500 px-2.5 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all duration-200"
//                       >
//                         Ajouter
//                       </motion.button>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>

//             {loading && !initialLoading && [...Array(4)].map((_, i) => <ProductSkeleton key={`more-sk-${i}`} />)}
//           </div>

//           <div ref={sentinelRef} className="h-1 w-full mt-4" aria-hidden="true" />

//           {!hasMore && !loading && filteredProducts.length > 0 && (
//             <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-zinc-500 text-sm mt-8 py-4">
//               ✓ Vous avez vu tous les produits disponibles
//             </motion.p>
//           )}
//         </main>

//         {/* BOUTON SCROLL TO TOP */}
//         <AnimatePresence>
//           {showScrollTop && (
//             <motion.button
//               initial={{ opacity: 0, scale: 0.7 }}
//               animate={{ opacity: 1, scale: 1 }}
//               exit={{ opacity: 0, scale: 0.7 }}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//               className="fixed bottom-6 right-6 z-50 bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded-full shadow-xl shadow-cyan-500/30 transition-colors"
//               aria-label="Remonter en haut"
//             >
//               <ChevronUp className="w-5 h-5" />
//             </motion.button>
//           )}
//         </AnimatePresence>
//       </div>
//     </>
//   );
// }




import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingCart,
  Star,
  SlidersHorizontal,
  X,
  ChevronUp,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShoppingBag
} from "lucide-react";
import  productsData  from "../data/products";
import { useCurrency, useCart } from "../context/CartContext";

/* ─────────────────────────────────────────────
   COMPOSANT : Image avec placeholder + fallback
───────────────────────────────────────────── */
function ProductImage({ src, alt }) {
  const [status, setStatus] = useState("loading");

  return (
    <div className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-800">
      <AnimatePresence>
        {status === "loading" && (
          <motion.div
            key="shimmer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 z-10"
          >
            <div className="w-full h-full bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-800 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
          </motion.div>
        )}
      </AnimatePresence>

      {status !== "error" ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-800 text-zinc-600 gap-2">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs font-medium">Image indisponible</span>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   COMPOSANT : Skeleton d'une carte produit
───────────────────────────────────────────── */
function ProductSkeleton() {
  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden">
      <div className="aspect-[4/5] bg-gradient-to-r from-zinc-800 via-zinc-700/60 to-zinc-800 bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]" />
      <div className="p-4 space-y-3">
        <div className="h-2.5 bg-zinc-800 rounded-full w-1/3 animate-pulse" />
        <div className="h-3.5 bg-zinc-800 rounded-full w-4/5 animate-pulse" />
        <div className="h-2.5 bg-zinc-800 rounded-full w-full animate-pulse" />
        <div className="h-2.5 bg-zinc-800 rounded-full w-3/5 animate-pulse" />
        <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
          <div className="h-5 bg-zinc-800 rounded-full w-1/4 animate-pulse" />
          <div className="h-8 w-8 bg-zinc-800 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   COMPOSANT PRINCIPAL : Products
───────────────────────────────────────────── */
export default function Products() {
  const { currency, exchangeRate } = useCurrency();
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // États pour les fenêtres contextuelles (Toast & Modal)
  const [toast, setToast] = useState({ show: false, productName: "" });
  const [selectedProduct, setSelectedProduct] = useState(null);

  const loadingRef = useRef(false);
  const pageRef = useRef(1);
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  // Formater les prix dynamiquement
  const formatPrice = (amount) => {
    return (
      (amount * exchangeRate).toLocaleString(undefined, {
        minimumFractionDigits: currency === "FCFA" ? 0 : 2,
        maximumFractionDigits: currency === "FCFA" ? 0 : 2,
      }) +
      " " +
      currency
    );
  };

  // Ajouter au panier et déclencher le toast
  const handleAddToCart = (product, e) => {
    if (e) e.stopPropagation(); // Évite d'ouvrir la modal si on clique sur le bouton de la carte
    addToCart(product);
    setToast({ show: true, productName: product.name });
  };

  // Fermer automatiquement le toast
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, productName: "" });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const fetchProductsImages = useCallback(async (pageNumber, isLoadMore = false) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    const PEXELS_API_KEY = "CPFrkSGXQ68s3IdQunl3YEiNTeUicnUkrXI3Y1HJ4clbq41xHxLCIWw1";
    try {
      const updatedProducts = await Promise.all(
        productsData.map(async (product, index) => {
          try {
            const res = await fetch(
              `https://api.pexels.com/v1/search?query=${encodeURIComponent(
                product.searchQuery || product.name
              )}&per_page=10&page=${pageNumber}`,
              { headers: { Authorization: PEXELS_API_KEY } }
            );

            if (!res.ok) throw new Error("Pexels error");

            const data = await res.json();
            const photos = data.photos ?? [];

            const img = photos.length > 0 ? photos[index % photos.length].src.large : null;

            return {
              ...product,
              id: `${product.id}__p${pageNumber}__i${index}`,
              image: img,
              price: isLoadMore ? +(product.price * (0.9 + Math.random() * 0.2)).toFixed(2) : product.price,
              rating: isLoadMore ? +(4.2 + Math.random() * 0.8).toFixed(1) : product.rating,
            };
          } catch {
            return {
              ...product,
              id: `${product.id}__p${pageNumber}__i${index}`,
              image: null,
              price: product.price,
              rating: product.rating,
            };
          }
        })
      );

      if (updatedProducts.length < productsData.length) setHasMore(false);

      setProducts((prev) => (isLoadMore ? [...prev, ...updatedProducts] : updatedProducts));
    } catch (error) {
      console.error("Erreur fetch:", error);
    } finally {
      loadingRef.current = false;
      setLoading(false);
      setInitialLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProductsImages(1, false);
  }, [fetchProductsImages]);

  useEffect(() => {
    if (!sentinelRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loadingRef.current && hasMore) {
          const next = pageRef.current + 1;
          pageRef.current = next;
          setPage(next);
          fetchProductsImages(next, true);
        }
      },
      { rootMargin: "200px" }
    );

    observerRef.current.observe(sentinelRef.current);

    return () => observerRef.current?.disconnect();
  }, [fetchProductsImages, hasMore]);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "Tous" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ["Tous", "Cosmétiques", "Artisanat"];

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>

      <div className="bg-zinc-950 min-h-screen text-zinc-100 relative">
        
        {/* ══════════════════════════════════
            NOTIFICATION SYSTEM (TOAST)
        ══════════════════════════════════ */}
        <AnimatePresence>
          {toast.show && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="fixed top-20 right-4 z-[300] bg-zinc-900 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs font-bold backdrop-blur-md min-w-[260px]"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-zinc-400 font-medium">Ajouté au panier !</p>
                <p className="truncate text-white text-xs">{toast.productName}</p>
              </div>
              <button 
                onClick={() => setToast({ show: false, productName: "" })}
                className="text-zinc-500 hover:text-white transition p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ══════════════════════════════════
            MODAL : FICHE PRODUIT DETAILLEE
        ══════════════════════════════════ */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[250] flex items-center justify-center p-4"
              onClick={() => setSelectedProduct(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-black text-white p-2 rounded-full border border-zinc-800 transition"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Gauche : Image */}
                <div className="h-64 md:h-full w-full bg-zinc-950 relative">
                  {selectedProduct.image ? (
                    <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-zinc-600 text-xs">Image indisponible</div>
                  )}
                  <span className="absolute top-4 left-4 bg-cyan-500 text-black px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                    {selectedProduct.category}
                  </span>
                </div>

                {/* Droite : Description & Actions */}
                <div className="p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-zinc-500 text-[11px] font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400" />{" "}
                      {selectedProduct.origin || "Production Locale"}
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight tracking-tight">
                      {selectedProduct.name}
                    </h3>

                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex items-center text-amber-400 bg-amber-400/5 px-2 py-0.5 rounded-md text-xs font-black gap-1">
                        <Star className="w-3 h-3 fill-amber-400" /> {selectedProduct.rating}
                      </div>
                      <span className="text-zinc-500 text-xs font-medium">({selectedProduct.reviews} avis)</span>
                    </div>

                    <p className="text-zinc-400 text-xs leading-relaxed pt-2">
                      {selectedProduct.description || "Aucune description supplémentaire disponible pour ce produit."}
                    </p>

                    <div className="bg-zinc-950/60 rounded-xl p-3 border border-zinc-800 text-[11px] text-zinc-500 font-medium space-y-1">
                      <p>📦 <span className="text-zinc-400">Disponibilité :</span> En stock ({selectedProduct.stock || 5} restants)</p>
                      <p>🚚 <span className="text-zinc-400">Livraison :</span> Standard &amp; Express disponible</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">Prix unitaire</span>
                      <span className="text-xl font-black text-cyan-400">{formatPrice(selectedProduct.price)}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        handleAddToCart(selectedProduct, e);
                        setSelectedProduct(null);
                      }}
                      className="flex-1 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl text-xs tracking-wide transition flex items-center justify-center gap-2 shadow-lg"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Ajouter au panier
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-xl"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Afrilink <span className="text-cyan-400">Market</span>
                </h1>
                <p className="text-zinc-400 text-sm mt-1">
                  {initialLoading
                    ? "Chargement du catalogue…"
                    : `${filteredProducts.length} produit${filteredProducts.length !== 1 ? "s" : ""} disponible${filteredProducts.length !== 1 ? "s" : ""}`}
                </p>
              </div>

              <button
                onClick={() => setShowFilters((v) => !v)}
                className="sm:hidden flex items-center gap-2 px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-semibold text-zinc-300"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filtres
                {selectedCategory !== "Tous" && (
                  <span className="bg-cyan-500 text-black text-xs font-black px-1.5 py-0.5 rounded-full">1</span>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* FILTRES STICKY */}
        <div className="top-0 z-50 bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="hidden sm:flex gap-4 items-center justify-between">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher un produit…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 transition placeholder-zinc-500"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex gap-2 items-center flex-shrink-0">
                {categories.map((cat) => (
                  <motion.button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                      selectedCategory === cat
                        ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
                        : "bg-zinc-900 border border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    {cat}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="sm:hidden flex gap-2 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Rechercher…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm focus:outline-none focus:border-cyan-500 transition placeholder-zinc-500"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="sm:hidden overflow-hidden"
                >
                  <div className="flex gap-2 pt-3 pb-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setShowFilters(false);
                        }}
                        className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex-shrink-0 ${
                          selectedCategory === cat
                            ? "bg-cyan-500 text-black"
                            : "bg-zinc-900 border border-zinc-700 text-zinc-400"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* GRILLE PRODUITS */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
          {!initialLoading && filteredProducts.length === 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24 text-center gap-4"
            >
              <div className="text-6xl">🔍</div>
              <h3 className="text-xl font-bold text-zinc-200">Aucun produit trouvé</h3>
              <p className="text-zinc-400 text-sm max-w-xs">Essayez de modifier votre recherche ou de changer de catégorie.</p>
              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("Tous");
                }}
                className="mt-2 px-5 py-2.5 bg-cyan-500 text-black font-bold text-sm rounded-xl hover:bg-cyan-400 transition"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 lg:gap-6">
            {initialLoading && [...Array(8)].map((_, i) => <ProductSkeleton key={`init-sk-${i}`} />)}

            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  onClick={() => setSelectedProduct(product)} // 🚨 Ouvre la fiche produit au clic sur la carte
                  className="group bg-zinc-900/60 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-cyan-500/10 hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <ProductImage src={product.image} alt={product.name} />

                    <span className="absolute top-2 left-2 z-10 text-[10px] font-black px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-zinc-200 border border-zinc-600/50">
                      {product.category}
                    </span>

                    <motion.div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => handleAddToCart(product, e)} // Intercepte le clic
                        className="bg-cyan-500 p-3 rounded-full text-black shadow-xl shadow-cyan-500/30"
                      >
                        <ShoppingCart size={18} />
                      </motion.button>
                    </motion.div>
                  </div>

                  <div className="p-3 sm:p-4 flex flex-col gap-1.5">
                    <div className="flex items-center gap-1 text-amber-400 text-xs">
                      <Star className="w-3 h-3 fill-amber-400 flex-shrink-0" />
                      <span className="font-semibold">{product.rating}</span>
                      <span className="text-zinc-500 text-[10px]">({product.reviews})</span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug group-hover:text-cyan-400 transition">
                      {product.name}
                    </h3>

                    <p className="hidden sm:block text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 mt-auto border-t border-zinc-800/80 gap-2">
                      <span className="text-base sm:text-lg font-black text-white whitespace-nowrap">
                        {formatPrice(product.price)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <motion.button
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.93 }}
                          onClick={(e) => handleAddToCart(product, e)} // Intercepte le clic
                          className="bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-black border border-cyan-500/30 hover:border-cyan-500 px-2.5 sm:px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all duration-200"
                        >
                          Ajouter
                        </motion.button>
                        
                        <span className="p-1.5 bg-zinc-950 group-hover:bg-cyan-500 group-hover:text-black rounded-lg text-zinc-500 transition border border-zinc-800 flex items-center justify-center">
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {loading && !initialLoading && [...Array(4)].map((_, i) => <ProductSkeleton key={`more-sk-${i}`} />)}
          </div>

          <div ref={sentinelRef} className="h-1 w-full mt-4" aria-hidden="true" />

          {!hasMore && !loading && filteredProducts.length > 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-zinc-500 text-sm mt-8 py-4">
              ✓ Vous avez vu tous les produits disponibles
            </motion.p>
          )}
        </main>

        {/* BOUTON SCROLL TO TOP */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 right-6 z-50 bg-cyan-500 hover:bg-cyan-400 text-black p-3 rounded-full shadow-xl shadow-cyan-500/30 transition-colors"
              aria-label="Remonter en haut"
            >
              <ChevronUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}