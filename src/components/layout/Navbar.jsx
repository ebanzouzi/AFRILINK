// import React, { useState, useEffect } from "react";
// import { Link, NavLink } from "react-router-dom";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   Sun,
//   Moon,
//   CreditCard,
//   LayoutGrid,
// } from "lucide-react";

// function Navbar() {
//   const [currency, setCurrency] = useState("€");
//   const [theme, setTheme] = useState(localStorage.getItem("theme") || "cupcake");

//   // Met à jour le thème HTML de DaisyUI
//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "cupcake" ? "dark" : "cupcake");
//   };

//   // Style partagé pour les liens actifs de la Navbar
//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
//         : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
//     }`;

//   return (
//     <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300">
//       {/* GAUCHE : MENU MOBILE & LOGO */}
//       <div className="navbar-start">
//         <div className="dropdown lg:hidden">
//           <button tabIndex={0} className="btn btn-ghost btn-circle">
//             <Menu className="h-5 w-5" />
//           </button>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200"
//           >
//             <li>
//               <Link to="/">Accueil</Link>
//             </li>
//             <li>
//               <Link to="/products">Boutique</Link>
//             </li>
//             <li>
//               <Link to="/cart">Mon Panier</Link>
//             </li>
//             <li>
//               <Link to="/checkout">Paiement</Link>
//             </li>
//           </ul>
//         </div>

//         {/* LE LOGO CONFORME (Fidèle à l'image du rapport) */}
//         <Link to="/" className="flex items-center gap-2 select-none group">
//           {/* Icône réseau interconnecté */}
//           <div className="w-9 h-9 rounded-full bg-[--color-primary] flex items-center justify-center relative transition-transform group-hover:scale-105 shadow-sm">
//             <div className="w-2 h-2 bg-white rounded-full"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
//           </div>
//           <div className="flex flex-col leading-none font-sans">
//             <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
//               AFRILINK
//             </span>
//             <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
//               EXPORT
//             </span>
//           </div>
//         </Link>
//       </div>

//       {/* CENTRE : NAVIGATION BUREAU (Utilisation de NavLink pour l'état actif) */}
//       <div className="navbar-center hidden lg:flex">
//         <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
//           <NavLink to="/" className={linkStyles}>
//             Accueil
//           </NavLink>
//           <NavLink to="/products" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <LayoutGrid className="w-4 h-4" /> Boutique
//             </span>
//           </NavLink>
//           <NavLink to="/checkout" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <CreditCard className="w-4 h-4" /> Passerelle
//             </span>
//           </NavLink>
//         </div>
//       </div>

//       {/* DROITE : UTILITIES (Theme, Currency, Cart) */}
//       <div className="navbar-end gap-2 md:gap-3">
//         {/* TOGGLE cupcake/DARK MODE */}
//         <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title={
//             theme === "cupcake" ? "Passer au mode sombre" : "Passer au mode clair"
//           }
//         >
//           {theme === "cupcake" ? (
//             <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
//           ) : (
//             <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
//           )}
//         </button>

//         {/* SÉLECTEUR DE DEVISE (Génie financier de la diaspora) */}
//         <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
//           <Globe className="w-3.5 h-3.5 text-base-content/60" />
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)}
//             className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
//           >
//             <option value="€">EUR (€)</option>
//             <option value="$">USD ($)</option>
//             <option value="FCFA">FCFA</option>
//           </select>
//         </div>

//         {/* INDICATEUR DU PANIER INTERACTIF */}
//         <Link
//           to="/cart"
//           className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title="Voir le panier"
//         >
//           <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
//           {/* Badge de notification du panier (on le liera plus tard au CartContext) */}
//           <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
//             0
//           </span>
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   Sun,
//   Moon,
//   CreditCard,
//   LayoutGrid,
//   LogOut,
//   User,
//   Store,
// } from "lucide-react";
// import { useCurrency, useCart } from "../../context/CartContext"; // 👈 Ajout ici
// import { Link, NavLink, useNavigate } from "react-router-dom";

// function Navbar() {
//   const { currency, setCurrency } = useCurrency(); // 👈 Devise globale
//   const { totalItems } = useCart(); // 👈 Compteur dynamique du panier
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "cupcake",
//   );

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "cupcake" ? "dark" : "cupcake");
//   };

//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
//         : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
//     }`;

//   const { user, logout } = useCart();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300">
//       {/* GAUCHE : MENU MOBILE & LOGO */}
//       <div className="navbar-start">
//         <div className="dropdown lg:hidden">
//           <button tabIndex={0} className="btn btn-ghost btn-circle">
//             <Menu className="h-5 w-5" />
//           </button>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200"
//           >
//             <li>
//               <Link to="/">Accueil</Link>
//             </li>
//             <li>
//               <Link to="/products">Boutique</Link>
//             </li>
//             <li>
//               <Link to="/cart">Mon Panier</Link>
//             </li>
//             <li>
//               <Link to="/checkout">Paiement</Link>
//             </li>
//           </ul>
//         </div>

//         <Link to="/" className="flex items-center gap-2 select-none group">
//           <div className="w-9 h-9 rounded-full bg-[--color-primary] flex items-center justify-center relative transition-transform group-hover:scale-105 shadow-sm">
//             <div className="w-2 h-2 bg-white rounded-full"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
//           </div>
//           <div className="flex flex-col leading-none font-sans">
//             <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
//               AFRILINK
//             </span>
//             <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
//               EXPORT
//             </span>
//           </div>
//         </Link>
//       </div>
//       {/* CENTRE : NAVIGATION BUREAU */}
//       <div className="navbar-center hidden lg:flex">
//         <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
//           <NavLink to="/" className={linkStyles}>
//             Accueil
//           </NavLink>
//           <NavLink to="/products" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <LayoutGrid className="w-4 h-4" /> Boutique
//             </span>
//           </NavLink>
//           <NavLink to="/checkout" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <CreditCard className="w-4 h-4" /> Passerelle
//             </span>
//           </NavLink>
//         </div>
//       </div>
//       {/* DROITE : UTILITIES */}
//       <div className="navbar-end gap-2 md:gap-3">
//         <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title={
//             theme === "cupcake"
//               ? "Passer au mode sombre"
//               : "Passer au mode clair"
//           }
//         >
//           {theme === "cupcake" ? (
//             <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
//           ) : (
//             <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
//           )}
//         </button>

//         {/* SÉLECTEUR DE DEVISE SYNCHRONISÉ */}
//         <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
//           <Globe className="w-3.5 h-3.5 text-base-content/60" />
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)} // 👈 Met à jour l'état global
//             className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
//           >
//             <option value="€">EUR (€)</option>
//             <option value="$">USD ($)</option>
//             <option value="FCFA">FCFA</option>
//           </select>
//         </div>

//         {/* INDICATEUR PANIER DYNAMIQUE */}
//         <Link
//           to="/cart"
//           className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title="Voir le panier"
//         >
//           <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
//           <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
//             {totalItems} {/* 👈 Affiche la vraie valeur en direct */}
//           </span>
//         </Link>
//       </div>

//       <div className="flex items-center gap-4">
//         {!user ? (
//           // S'IL N'EST PAS CONNECTÉ : On affiche les boutons standard
//           <>
//             <Link
//               to="/auth"
//               className="text-xs font-bold text-zinc-400 hover:text-white transition px-3 py-1.5"
//             >
//               Se connecter
//             </Link>
//             <Link
//               to="/auth"
//               className="text-xs font-black bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl shadow-md transition"
//             >
//               Devenir Vendeur
//             </Link>
//           </>
//         ) : (
//           // S'IL EST CONNECTÉ : On masque les options et on affiche son profil simplifié
//           <div className="flex items-center gap-3 bg-zinc-950 p-1.5 pr-3 border border-zinc-800 rounded-xl">
//             <div
//               className={`p-2 rounded-lg ${user.role === "seller" ? "bg-cyan-500/10 text-cyan-400" : "bg-zinc-800 text-zinc-400"}`}
//             >
//               {user.role === "seller" ? (
//                 <Store className="w-3.5 h-3.5" />
//               ) : (
//                 <User className="w-3.5 h-3.5" />
//               )}
//             </div>

//             <div className="text-left hidden sm:block">
//               <p className="text-[11px] font-black text-white leading-tight">
//                 {user.name}
//               </p>
//               <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">
//                 {user.role === "seller" ? "Espace Vendeur (15%)" : "Acheteur"}
//               </p>
//             </div>

//             {user.role === "seller" && (
//               <Link
//                 to="/admin"
//                 className="text-[10px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-300 hover:border-cyan-500 px-2 py-1 rounded-md transition"
//               >
//                 Console
//               </Link>
//             )}

//             <button
//               onClick={handleLogout}
//               className="p-1.5 text-zinc-500 hover:text-red-400 transition"
//               title="Se déconnecter"
//             >
//               <LogOut className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Navbar;





// import React, { useState, useEffect } from "react";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   Sun,
//   Moon,
//   CreditCard,
//   LayoutGrid,
//   LogOut,
//   User,
//   Store,
// } from "lucide-react";
// import { useCurrency, useCart } from "../../context/CartContext";
// import { Link, NavLink, useNavigate } from "react-router-dom";

// function Navbar() {
//   const { currency, setCurrency } = useCurrency(); // Devise globale
//   const { totalItems, user, logout } = useCart(); // États globaux synchronisés
//   const navigate = useNavigate();
  
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "cupcake",
//   );

//   useEffect(() => {
//     document.documentElement.setAttribute("data-theme", theme);
//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "cupcake" ? "dark" : "cupcake");
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   // Styles dynamiques des liens de navigation (DaisyUI + Custom CSS)
//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
//         : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
//     }`;

//   return (
//     <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300 border-b border-base-200">
      
//       {/* 1️⃣ GAUCHE : MENU MOBILE & LOGO */}
//       <div className="navbar-start">
//         <div className="dropdown lg:hidden">
//           <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Menu principal">
//             <Menu className="h-5 w-5" />
//           </button>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200 gap-1"
//           >
//             <li><Link to="/">Accueil</Link></li>
//             <li><Link to="/products">Boutique</Link></li>
//             <li><Link to="/cart">Mon Panier ({totalItems})</Link></li>
//             <li><Link to="/checkout">Paiement</Link></li>
//             {user?.role === "seller" && <li><Link to="/admin" className="text-primary font-bold">Console Vendeur</Link></li>}
//           </ul>
//         </div>

//         <Link to="/" className="flex items-center gap-2 select-none group">
//           <div className="w-9 h-9 rounded-full bg-[--color-primary] flex items-center justify-center relative transition-transform group-hover:scale-105 shadow-sm">
//             <div className="w-2 h-2 bg-white rounded-full"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
//           </div>
//           <div className="flex flex-col leading-none font-sans">
//             <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
//               AFRILINK
//             </span>
//             <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
//               EXPORT
//             </span>
//           </div>
//         </Link>
//       </div>

//       {/* 2️⃣ CENTRE : NAVIGATION DESKTOP */}
//       <div className="navbar-center hidden lg:flex">
//         <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
//           <NavLink to="/" className={linkStyles}>
//             Accueil
//           </NavLink>
//           <NavLink to="/products" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <LayoutGrid className="w-4 h-4" /> Boutique
//             </span>
//           </NavLink>
//           <NavLink to="/checkout" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <CreditCard className="w-4 h-4" /> Passerelle
//             </span>
//           </NavLink>
//         </div>
//       </div>

//       {/* 3️⃣ DROITE : UTILITIES (THEME, DEVISE, PANIER & COMPTE COMPLET) */}
//       <div className="navbar-end gap-2 md:gap-3">
        
//         {/* BOUTON LIGHT/DARK MODE */}
//         <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title={theme === "cupcake" ? "Passer au mode sombre" : "Passer au mode clair"}
//         >
//           {theme === "cupcake" ? (
//             <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
//           ) : (
//             <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
//           )}
//         </button>

//         {/* SÉLECTEUR DE DEVISE GLOBAL */}
//         <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
//           <Globe className="w-3.5 h-3.5 text-base-content/60" />
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)}
//             className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
//           >
//             <option value="€">EUR (€)</option>
//             <option value="$">USD ($)</option>
//             <option value="FCFA">FCFA</option>
//           </select>
//         </div>

//         {/* COMPTEUR PANIER DYNAMIQUE */}
//         <Link
//           to="/cart"
//           className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md mr-1"
//           title="Voir le panier"
//         >
//           <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
//           {totalItems > 0 && (
//             <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
//               {totalItems}
//             </span>
//           )}
//         </Link>

//         {/* ZONE AUTHENTIFICATION DYNAMIQUE (Intégrée proprement dans la Navbar) */}
//         {!user ? (
//           // CAS NON CONNECTÉ : Liens épurés et boutons fluides
//           <div className="flex items-center gap-1.5">
//             <Link
//               to="/auth"
//               className="btn btn-ghost btn-xs md:btn-sm text-xs font-bold text-base-content/70 hover:text-base-content"
//             >
//               Log In
//             </Link>
//             <Link
//               to="/auth"
//               className="btn btn-primary btn-xs md:btn-sm font-black text-white rounded-xl shadow-sm lowercase first-letter:uppercase"
//             >
//               Sign Up
//             </Link>
//           </div>
//         ) : (
//           // CAS CONNECTÉ : Bloc badge harmonisé avec le thème global (DaisyUI theme-safe)
//           <div className="flex items-center gap-2 bg-base-200 border border-base-300 p-1 pr-2.5 rounded-xl max-h-10 md:max-h-none">
//             <div
//               className={`p-1.5 md:p-2 rounded-lg ${
//                 user.role === "seller" 
//                   ? "bg-primary/10 text-primary" 
//                   : "bg-secondary/10 text-secondary"
//               }`}
//             >
//               {user.role === "seller" ? (
//                 <Store className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               ) : (
//                 <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               )}
//             </div>

//             <div className="text-left hidden sm:block leading-tight">
//               <p className="text-[11px] font-black text-base-content">
//                 {user.name}
//               </p>
//               <p className="text-[9px] text-base-content/60 font-bold uppercase tracking-wider">
//                 {user.role === "seller" ? "Vendeur (15%)" : "Acheteur"}
//               </p>
//             </div>

//             {user.role === "seller" && (
//               <Link
//                 to="/admin"
//                 className="btn btn-xs btn-outline btn-primary font-bold text-[10px] px-2 min-h-0 h-7 rounded-lg"
//               >
//                 Console
//               </Link>
//             )}

//             <button
//               onClick={handleLogout}
//               className="btn btn-ghost btn-circle btn-xs text-base-content/40 hover:text-error transition-colors"
//               title="Se déconnecter"
//             >
//               <LogOut className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default Navbar;







// import React, { useState, useEffect } from "react";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   Sun,
//   Moon,
//   CreditCard,
//   LayoutGrid,
//   LogOut,
//   User,
//   Store,
// } from "lucide-react";
// import { useCurrency, useCart } from "../../context/CartContext";
// import { Link, NavLink, useNavigate } from "react-router-dom";

// function Navbar() {
//   const { currency, setCurrency } = useCurrency(); // Devise globale
//   const { totalItems, user, logout } = useCart(); // États globaux synchronisés
//   const navigate = useNavigate();
  
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "cupcake",
//   );

//   useEffect(() => {
//     const root = window.document.documentElement;
//     // 1. Application du thème pour DaisyUI
//     root.setAttribute("data-theme", theme);
    
//     // 2. Application de la classe globale pour forcer les pages stylisées en Tailwind sombre pur
//     if (theme === "dark") {
//       root.classList.add("dark");
//     } else {
//       root.classList.remove("dark");
//     }

//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "cupcake" ? "dark" : "cupcake");
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   // Styles dynamiques des liens de navigation (DaisyUI + Custom CSS)
//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
//         : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
//     }`;

//   return (
//     <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300 border-b border-base-200">
      
//       {/* 1️⃣ GAUCHE : MENU MOBILE & LOGO */}
//       <div className="navbar-start">
//         <div className="dropdown lg:hidden">
//           <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Menu principal">
//             <Menu className="h-5 w-5" />
//           </button>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200 gap-1"
//           >
//             <li><Link to="/">Accueil</Link></li>
//             <li><Link to="/products">Boutique</Link></li>
//             <li><Link to="/cart">Mon Panier ({totalItems})</Link></li>
//             <li><Link to="/checkout">Paiement</Link></li>
//             {user?.role === "seller" && <li><Link to="/admin" className="text-primary font-bold">Console Vendeur</Link></li>}
//           </ul>
//         </div>

//         <Link to="/" className="flex items-center gap-2 select-none group">
//           <div className="w-9 h-9 rounded-full bg-[--color-primary] flex items-center justify-center relative transition-transform group-hover:scale-105 shadow-sm">
//             <div className="w-2 h-2 bg-white rounded-full"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
//           </div>
//           <div className="flex flex-col leading-none font-sans">
//             <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
//               AFRILINK
//             </span>
//             <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
//               EXPORT
//             </span>
//           </div>
//         </Link>
//       </div>

//       {/* 2️⃣ CENTRE : NAVIGATION DESKTOP */}
//       <div className="navbar-center hidden lg:flex">
//         <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
//           <NavLink to="/" className={linkStyles}>
//             Accueil
//           </NavLink>
//           <NavLink to="/products" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <LayoutGrid className="w-4 h-4" /> Boutique
//             </span>
//           </NavLink>
//           <NavLink to="/checkout" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <CreditCard className="w-4 h-4" /> Passerelle
//             </span>
//           </NavLink>
//         </div>
//       </div>

//       {/* 3️⃣ DROITE : UTILITIES (THEME, DEVISE, PANIER & COMPTE COMPLET) */}
//       <div className="navbar-end gap-2 md:gap-3">
        
//         {/* BOUTON LIGHT/DARK MODE */}
//         {/* <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title={theme === "cupcake" ? "Passer au mode sombre" : "Passer au mode clair"}
//         >
//           {theme === "cupcake" ? (
//             <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
//           ) : (
//             <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
//           )}
//         </button> */}

//         {/* SÉLECTEUR DE DEVISE GLOBAL */}
//         <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
//           <Globe className="w-3.5 h-3.5 text-base-content/60" />
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)}
//             className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
//           >
//             <option value="€">EUR (€)</option>
//             <option value="$">USD ($)</option>
//             <option value="FCFA">FCFA</option>
//           </select>
//         </div>

//         {/* COMPTEUR PANIER DYNAMIQUE */}
//         <Link
//           to="/cart"
//           className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md mr-1"
//           title="Voir le panier"
//         >
//           <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
//           {totalItems > 0 && (
//             <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
//               {totalItems}
//             </span>
//           )}
//         </Link>

//         {/* ZONE AUTHENTIFICATION DYNAMIQUE (Intégrée proprement dans la Navbar) */}
//         {!user ? (
//           // CAS NON CONNECTÉ : Liens épurés et boutons fluides
//           <div className="flex items-center gap-1.5">
//             <Link
//               to="/auth"
//               className="btn btn-ghost btn-xs md:btn-sm text-xs font-bold text-base-content/70 hover:text-base-content"
//             >
//               Log In
//             </Link>
//             <Link
//               to="/auth"
//               className="btn btn-primary btn-xs md:btn-sm font-black text-white rounded-xl shadow-sm lowercase first-letter:uppercase"
//             >
//               Sign Up
//             </Link>
//           </div>
//         ) : (
//           // CAS CONNECTÉ : Bloc badge harmonisé avec le thème global (DaisyUI theme-safe)
//           <div className="flex items-center gap-2 bg-base-200 border border-base-300 p-1 pr-2.5 rounded-xl max-h-10 md:max-h-none">
//             <div
//               className={`p-1.5 md:p-2 rounded-lg ${
//                 user.role === "seller" 
//                   ? "bg-primary/10 text-primary" 
//                   : "bg-secondary/10 text-secondary"
//               }`}
//             >
//               {user.role === "seller" ? (
//                 <Store className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               ) : (
//                 <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               )}
//             </div>

//             <div className="text-left hidden sm:block leading-tight">
//               <p className="text-[11px] font-black text-base-content">
//                 {user.name}
//               </p>
//               <p className="text-[9px] text-base-content/60 font-bold uppercase tracking-wider">
//                 {user.role === "seller" ? "Vendeur (15%)" : "Acheteur"}
//               </p>
//             </div>

//             {user.role === "seller" && (
//               <Link
//                 to="/admin"
//                 className="btn btn-xs btn-outline btn-primary font-bold text-[10px] px-2 min-h-0 h-7 rounded-lg"
//               >
//                 Console
//               </Link>
//             )}

//             <button
//               onClick={handleLogout}
//               className="btn btn-ghost btn-circle btn-xs text-base-content/40 hover:text-error transition-colors"
//               title="Se déconnecter"
//             >
//               <LogOut className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default Navbar;


// import React, { useState, useEffect } from "react";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   Sun,
//   Moon,
//   CreditCard,
//   LayoutGrid,
//   LogOut,
//   User,
//   Store,
//   Sliders, // Importation d'une icône sympa pour le Dashboard au centre
// } from "lucide-react";
// import { useCurrency, useCart } from "../../context/CartContext";
// import { Link, NavLink, useNavigate } from "react-router-dom";

// function Navbar() {
//   const { currency, setCurrency } = useCurrency(); // Devise globale
//   const { totalItems, user, logout } = useCart(); // États globaux synchronisés
//   const navigate = useNavigate();
  
//   const [theme, setTheme] = useState(
//     localStorage.getItem("theme") || "cupcake",
//   );

//   useEffect(() => {
//     const root = window.document.documentElement;
//     root.setAttribute("data-theme", theme);
    
//     if (theme === "dark") {
//       root.classList.add("dark");
//     } else {
//       root.classList.remove("dark");
//     }

//     localStorage.setItem("theme", theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === "cupcake" ? "dark" : "cupcake");
//   };

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   // Styles dynamiques des liens de navigation (DaisyUI + Custom CSS)
//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
//         : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
//     }`;

//   return (
//     <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300 border-b border-base-200">
      
//       {/* 1️⃣ GAUCHE : MENU MOBILE & LOGO */}
//       <div className="navbar-start">
//         <div className="dropdown lg:hidden">
//           <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Menu principal">
//             <Menu className="h-5 w-5" />
//           </button>
//           <ul
//             tabIndex={0}
//             className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200 gap-1"
//           >
//             <li><Link to="/">Accueil</Link></li>
//             <li><Link to="/products">Boutique</Link></li>
//             <li><Link to="/cart">Mon Panier ({totalItems})</Link></li>
//             <li><Link to="/checkout">Paiement</Link></li>
//             {user?.role === "seller" && <li><Link to="/admin" className="text-primary font-bold">Console Vendeur</Link></li>}
//           </ul>
//         </div>

//         <Link to="/" className="flex items-center gap-2 select-none group">
//           <div className="w-9 h-9 rounded-full bg-[--color-primary] flex items-center justify-center relative transition-transform group-hover:scale-105 shadow-sm">
//             <div className="w-2 h-2 bg-white rounded-full"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
//             <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
//           </div>
//           <div className="flex flex-col leading-none font-sans">
//             <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
//               AFRILINK
//             </span>
//             <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
//               EXPORT
//             </span>
//           </div>
//         </Link>
//       </div>

//       {/* 2️⃣ CENTRE : NAVIGATION DESKTOP AJUSTÉE */}
//       <div className="navbar-center hidden lg:flex">
//         <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
//           <NavLink to="/" className={linkStyles}>
//             Accueil
//           </NavLink>
          
//           <NavLink to="/products" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <LayoutGrid className="w-4 h-4" /> Boutique
//             </span>
//           </NavLink>
          
//           <NavLink to="/checkout" className={linkStyles}>
//             <span className="flex items-center gap-1.5">
//               <CreditCard className="w-4 h-4" /> Passerelle
//             </span>
//           </NavLink>

//           {/* OPTION VENDEUR SUPPLÉMENTAIRE AU CENTRE */}
//           {user?.role === "seller" && (
//             <NavLink to="/admin" className={linkStyles}>
//               <span className="flex items-center gap-1.5 text-primary">
//                 <Sliders className="w-4 h-4" /> Dashboard
//               </span>
//             </NavLink>
//           )}
//         </div>
//       </div>

//       {/* 3️⃣ DROITE : UTILITIES (THEME, DEVISE, PANIER & COMPTE COMPLET) */}
//       <div className="navbar-end gap-2 md:gap-3">
        
//         {/* BOUTON LIGHT/DARK MODE */}
//         {/* <button
//           onClick={toggleTheme}
//           className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
//           title={theme === "cupcake" ? "Passer au mode sombre" : "Passer au mode clair"}
//         >
//           {theme === "cupcake" ? (
//             <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
//           ) : (
//             <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
//           )}
//         </button> */}

//         {/* SÉLECTEUR DE DEVISE GLOBAL */}
//         <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
//           <Globe className="w-3.5 h-3.5 text-base-content/60" />
//           <select
//             value={currency}
//             onChange={(e) => setCurrency(e.target.value)}
//             className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
//           >
//             <option value="€">EUR (€)</option>
//             <option value="$">USD ($)</option>
//             <option value="FCFA">FCFA</option>
//           </select>
//         </div>

//         {/* COMPTEUR PANIER DYNAMIQUE */}
//         <Link
//           to="/cart"
//           className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md mr-1"
//           title="Voir le panier"
//         >
//           <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
//           {totalItems > 0 && (
//             <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
//               {totalItems}
//             </span>
//           )}
//         </Link>

//         {/* ZONE AUTHENTIFICATION DYNAMIQUE */}
//         {!user ? (
//           <div className="flex items-center gap-1.5">
//             <Link
//               to="/auth"
//               className="btn btn-ghost btn-xs md:btn-sm text-xs font-bold text-base-content/70 hover:text-base-content"
//             >
//               Log In
//             </Link>
//             <Link
//               to="/auth"
//               className="btn btn-primary btn-xs md:btn-sm font-black text-white rounded-xl shadow-sm lowercase first-letter:uppercase"
//             >
//               Sign Up
//             </Link>
//           </div>
//         ) : (
//           <div className="flex items-center gap-2 bg-base-200 border border-base-300 p-1 pr-2.5 rounded-xl max-h-10 md:max-h-none">
//             <div
//               className={`p-1.5 md:p-2 rounded-lg ${
//                 user.role === "seller" 
//                   ? "bg-primary/10 text-primary" 
//                   : "bg-secondary/10 text-secondary"
//               }`}
//             >
//               {user.role === "seller" ? (
//                 <Store className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               ) : (
//                 <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
//               )}
//             </div>

//             <div className="text-left hidden sm:block leading-tight">
//               <p className="text-[11px] font-black text-base-content">
//                 {user.name}
//               </p>
//               <p className="text-[9px] text-base-content/60 font-bold uppercase tracking-wider">
//                 {user.role === "seller" ? "Vendeur (15%)" : "Acheteur"}
//               </p>
//             </div>

//             {user.role === "seller" && (
//               <Link
//                 to="/admin"
//                 className="btn btn-xs btn-outline btn-primary font-bold text-[10px] px-2 min-h-0 h-7 rounded-lg"
//               >
//                 Console
//               </Link>
//             )}

//             <button
//               onClick={handleLogout}
//               className="btn btn-ghost btn-circle btn-xs text-base-content/40 hover:text-error transition-colors"
//               title="Se déconnecter"
//             >
//               <LogOut className="w-3.5 h-3.5" />
//             </button>
//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default Navbar;




import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Globe,
  Menu,
  Sun,
  Moon,
  CreditCard,
  LayoutGrid,
  LogOut,
  User,
  Store,
  Sliders, // Importation d'une icône sympa pour le Dashboard au centre
} from "lucide-react";
import { useCurrency, useCart } from "../../context/CartContext";
import { Link, NavLink, useNavigate } from "react-router-dom";

// SI TON IMAGE EST DANS LE DOSSIER 'src/assets', TU PEUX L'IMPORTER ICI :
// import monLogo from "../../assets/le_nom_de_ton_image.jpg";

function Navbar() {
  const { currency, setCurrency } = useCurrency(); // Devise globale
  const { totalItems, user, logout } = useCart(); // États globaux synchronisés
  const navigate = useNavigate();
  
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "cupcake",
  );

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute("data-theme", theme);
    
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "cupcake" ? "dark" : "cupcake");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Styles dynamiques des liens de navigation (DaisyUI + Custom CSS)
  const linkStyles = ({ isActive }) =>
    `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
      isActive
        ? "text-[--color-primary] bg-[--color-primary]/10 font-bold"
        : "text-base-content/80 hover:text-[--color-primary] hover:bg-base-200"
    }`;

  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300 border-b border-base-200">
      
      {/* 1️⃣ GAUCHE : MENU MOBILE & LOGO */}
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <button tabIndex={0} className="btn btn-ghost btn-circle" aria-label="Menu principal">
            <Menu className="h-5 w-5" />
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-lg bg-base-100 rounded-xl w-56 border border-base-200 gap-1"
          >
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/products">Boutique</Link></li>
            <li><Link to="/cart">Mon Panier ({totalItems})</Link></li>
            <li><Link to="/checkout">Paiement</Link></li>
            {user?.role === "seller" && <li><Link to="/admin" className="text-primary font-bold">Console Vendeur</Link></li>}
          </ul>
        </div>

        <Link to="/" className="flex items-center gap-2 select-none group">
          {/* PLACE RÉSERVÉE POUR TON LOGO (Ajuste la taille avec h-9 et w-9 si besoin) */}
          <img 
            src="/logo.png" 
            alt="Afrilink Logo" 
            className="h-9 w-9 object-contain transition-transform group-hover:scale-105"
          />
          
          <div className="flex flex-col leading-none font-sans">
            <span className="text-lg md:text-xl font-black tracking-wider text-[--color-primary]">
              AFRILINK
            </span>
            <span className="text-xs md:text-sm font-bold tracking-[0.22em] text-[--color-secondary] mt-0.5">
              EXPORT
            </span>
          </div>
        </Link>
      </div>

      {/* 2️⃣ CENTRE : NAVIGATION DESKTOP AJUSTÉE */}
      <div className="navbar-center hidden lg:flex">
        <div className="flex items-center gap-2 bg-base-200/50 p-1.5 rounded-xl border border-base-300/30">
          <NavLink to="/" className={linkStyles}>
            Accueil
          </NavLink>
          
          <NavLink to="/products" className={linkStyles}>
            <span className="flex items-center gap-1.5">
              <LayoutGrid className="w-4 h-4" /> Boutique
            </span>
          </NavLink>
          
          <NavLink to="/checkout" className={linkStyles}>
            <span className="flex items-center gap-1.5">
              <CreditCard className="w-4 h-4" /> Passerelle
            </span>
          </NavLink>

          {/* OPTION VENDEUR SUPPLÉMENTAIRE AU CENTRE */}
          {user?.role === "seller" && (
            <NavLink to="/admin" className={linkStyles}>
              <span className="flex items-center gap-1.5 text-primary">
                <Sliders className="w-4 h-4" /> Dashboard
              </span>
            </NavLink>
          )}
        </div>
      </div>

      {/* 3️⃣ DROITE : UTILITIES (THEME, DEVISE, PANIER & COMPTE COMPLET) */}
      <div className="navbar-end gap-2 md:gap-3">
        
        {/* BOUTON LIGHT/DARK MODE */}
        {/* <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
          title={theme === "cupcake" ? "Passer au mode sombre" : "Passer au mode clair"}
        >
          {theme === "cupcake" ? (
            <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
          ) : (
            <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
          )}
        </button> */}

        {/* SÉLECTEUR DE DEVISE GLOBAL */}
        <div className="flex items-center gap-1 bg-base-200 border border-base-300/50 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
          <Globe className="w-3.5 h-3.5 text-base-content/60" />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary] text-xs md:text-sm"
          >
            <option value="€">EUR (€)</option>
            <option value="$">USD ($)</option>
            <option value="FCFA">FCFA</option>
          </select>
        </div>

        {/* COMPTEUR PANIER DYNAMIQUE */}
        <Link
          to="/cart"
          className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md mr-1"
          title="Voir le panier"
        >
          <ShoppingCart className="w-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
          {totalItems > 0 && (
            <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold shadow-sm animate-pulse">
              {totalItems}
            </span>
          )}
        </Link>

        {/* ZONE AUTHENTIFICATION DYNAMIQUE */}
        {!user ? (
          <div className="flex items-center gap-1.5">
            <Link
              to="/auth"
              className="btn btn-ghost btn-xs md:btn-sm text-xs font-bold text-base-content/70 hover:text-base-content"
            >
              Log In
            </Link>
            <Link
              to="/auth"
              className="btn btn-primary btn-xs md:btn-sm font-black text-white rounded-xl shadow-sm lowercase first-letter:uppercase"
            >
              Sign Up
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-base-200 border border-base-300 p-1 pr-2.5 rounded-xl max-h-10 md:max-h-none">
            <div
              className={`p-1.5 md:p-2 rounded-lg ${
                user.role === "seller" 
                  ? "bg-primary/10 text-primary" 
                  : "bg-secondary/10 text-secondary"
              }`}
            >
              {user.role === "seller" ? (
                <Store className="w-3.5 h-3.5 md:w-4 md:h-4" />
              ) : (
                <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
              )}
            </div>

            <div className="text-left hidden sm:block leading-tight">
              <p className="text-[11px] font-black text-base-content">
                {user.name}
              </p>
              <p className="text-[9px] text-base-content/60 font-bold uppercase tracking-wider">
                {user.role === "seller" ? "Vendeur (15%)" : "Acheteur"}
              </p>
            </div>

            {user.role === "seller" && (
              <Link
                to="/admin"
                className="btn btn-xs btn-outline btn-primary font-bold text-[10px] px-2 min-h-0 h-7 rounded-lg"
              >
                Console
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="btn btn-ghost btn-circle btn-xs text-base-content/40 hover:text-error transition-colors"
              title="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Navbar;