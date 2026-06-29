// import React, { useState, useEffect } from "react";
// import {
//   ShoppingCart,
//   Globe,
//   Menu,
//   CreditCard,
//   LayoutGrid,
//   LogOut,
//   User,
//   Store,
//   Sliders,
//   X,
// } from "lucide-react";
// import { useCurrency, useCart } from "../../context/CartContext";
// import { Link, NavLink, useNavigate } from "react-router-dom";

// function Navbar() {
//   const { currency, setCurrency } = useCurrency();
//   const { totalItems, user, logout } = useCart();
//   const navigate = useNavigate();

//   const [isOpen, setIsOpen] = useState(false);

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   const linkStyles = ({ isActive }) =>
//     `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
//       isActive
//         ? "text-primary bg-primary/10 font-bold"
//         : "text-base-content hover:text-primary hover:bg-base-200"
//     }`;

//   return (
//     <>
//       {/* NAVBAR */}{" "}
//       <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-3 md:px-8 border-b border-base-200">
//         {/* LEFT */}{" "}
//         <div className="navbar-start gap-2">
//           {/* MOBILE MENU BUTTON */}
//           <button
//             onClick={() => setIsOpen(true)}
//             className="btn btn-ghost btn-circle lg:hidden"
//           >
//             {" "}
//             <Menu className="h-5 w-5" />{" "}
//           </button>

//           <Link to="/" className="flex items-center gap-2">
//             <img src="/logo.png" alt="logo" className="h-8 w-8" />
//             <div className="leading-none">
//               <p className="font-black text-primary text-sm md:text-lg">
//                 AFRILINK
//               </p>
//               <p className="text-[10px] md:text-xs text-secondary tracking-wider">
//                 EXPORT
//               </p>
//             </div>
//           </Link>
//         </div>
//         {/* CENTER */}
//         <div className="navbar-center hidden lg:flex">
//           <div className="flex items-center gap-2 bg-base-200 px-2 py-1 rounded-xl">
//             <NavLink to="/" className={linkStyles}>
//               Accueil
//             </NavLink>

//             <NavLink to="/products" className={linkStyles}>
//               <span className="flex items-center gap-1">
//                 <LayoutGrid className="w-4 h-4" /> Boutique
//               </span>
//             </NavLink>

//             <NavLink to="/checkout" className={linkStyles}>
//               <span className="flex items-center gap-1">
//                 <CreditCard className="w-4 h-4" /> Paiement
//               </span>
//             </NavLink>

//             {user?.role === "seller" && (
//               <NavLink to="/admin" className={linkStyles}>
//                 <span className="flex items-center gap-1 text-primary">
//                   <Sliders className="w-4 h-4" /> Dashboard
//                 </span>
//               </NavLink>
//             )}
//           </div>
//         </div>
//         {/* RIGHT */}
//         <div className="navbar-end gap-1 md:gap-2">
//           {/* CURRENCY */}
//           <div className="hidden sm:flex items-center gap-1 bg-base-200 px-2 py-1 rounded-full text-xs">
//             <Globe className="w-3 h-3" />
//             <select
//               value={currency}
//               onChange={(e) => setCurrency(e.target.value)}
//               className="bg-transparent outline-none font-bold text-primary"
//             >
//               <option value="€">€</option>
//               <option value="$">$</option>
//               <option value="FCFA">FCFA</option>
//             </select>
//           </div>

//           {/* CART */}
//           <Link to="/checkout" className="btn btn-ghost btn-circle relative">
//             <ShoppingCart className="w-5 h-5 text-primary" />
//             {totalItems > 0 && (
//               <span className="absolute -top-1 -right-1 badge badge-xs badge-secondary">
//                 {totalItems}
//               </span>
//             )}
//           </Link>

//           {/* AUTH */}
//           {!user ? (
//             <Link to="/auth" className="btn btn-primary btn-xs md:btn-sm">
//               Login
//             </Link>
//           ) : (
//             <div className="hidden sm:flex items-center gap-2 bg-base-200 px-2 py-1 rounded-lg">
//               {user.role === "seller" ? (
//                 <Store className="w-4 h-4 text-primary" />
//               ) : (
//                 <User className="w-4 h-4" />
//               )}
//               <button onClick={handleLogout} className="btn btn-ghost btn-xs">
//                 <LogOut className="w-4 h-4" />
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//       {/* MOBILE SIDEBAR */}
//       <div
//         className={`fixed inset-0 z-50 flex transition-all duration-500 ${
//           isOpen ? "pointer-events-auto" : "pointer-events-none"
//         }`}
//       >
//         {/* BACKDROP */}
//         <div
//           className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
//             isOpen ? "opacity-100" : "opacity-0"
//           }`}
//           onClick={() => setIsOpen(false)}
//         />

//         {/* SIDEBAR */}
//         <div
//           className={`relative bg-base-100 w-72 h-full shadow-xl p-5 flex flex-col gap-4 transform transition-transform duration-500 ease-out ${
//             isOpen ? "translate-x-0" : "-translate-x-full"
//           }`}
//         >
//           {/* CLOSE */}
//           <button onClick={() => setIsOpen(false)} className="self-end">
//             <X />
//           </button>

//           <Link to="/" onClick={() => setIsOpen(false)}>
//             Accueil
//           </Link>
//           <Link to="/products" onClick={() => setIsOpen(false)}>
//             Boutique
//           </Link>
//           <Link to="/cart" onClick={() => setIsOpen(false)}>
//             Panier ({totalItems})
//           </Link>
//           {/* <Link to="/checkout" onClick={() => setIsOpen(false)}>
//             Paiement
//           </Link> */}

//           {user?.role === "seller" && <Link to="/admin">Dashboard</Link>}

//           {/* Currency mobile */}
//           <div className="mt-4">
//             <select
//               value={currency}
//               onChange={(e) => setCurrency(e.target.value)}
//               className="select select-bordered w-full"
//             >
//               <option value="€">EUR</option>
//               <option value="$">USD</option>
//               <option value="FCFA">FCFA</option>
//             </select>
//           </div>

//           {/* Auth mobile */}
//           {!user ? (
//             <Link to="/auth" className="btn btn-primary w-full mt-4">
//               Login / Sign up
//             </Link>
//           ) : (
//             <button
//               onClick={handleLogout}
//               className="btn btn-error w-full mt-4"
//             >
//               Logout
//             </button>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// export default Navbar;






import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Globe,
  Menu,
  CreditCard,
  LayoutGrid,
  LogOut,
  User,
  Store,
  Sliders,
  X,
  Home, // ✅ Ajouté pour l'icône Accueil
} from "lucide-react";
import { useCurrency, useCart } from "../../context/CartContext";
import { Link, NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const { currency, setCurrency } = useCurrency();
  const { totalItems, user, logout } = useCart();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkStyles = ({ isActive }) =>
    `font-semibold transition-all duration-200 px-3 py-2 rounded-lg text-sm ${
      isActive
        ? "text-primary bg-primary/10 font-bold"
        : "text-base-content hover:text-primary hover:bg-base-200"
    }`;

  return (
    <>
      {/* NAVBAR */}{" "}
      <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-3 md:px-8 border-b border-base-200">
        {/* LEFT */}{" "}
        <div className="navbar-start gap-2">
          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className="btn btn-ghost btn-circle lg:hidden"
          >
            {" "}
            <Menu className="h-5 w-5" />{" "}
          </button>

          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="logo" className="h-8 w-8" />
            <div className="leading-none">
              <p className="font-black text-primary text-sm md:text-lg">
                AFRILINK
              </p>
              <p className="text-[10px] md:text-xs text-secondary tracking-wider">
                EXPORT
              </p>
            </div>
          </Link>
        </div>
        {/* CENTER */}
        <div className="navbar-center hidden lg:flex">
          <div className="flex items-center gap-2 bg-base-200 px-2 py-1 rounded-xl">
            {/* ✅ AJOUT ICÔNE : Accueil PC */}
            <NavLink to="/" className={linkStyles}>
              <span className="flex items-center gap-1.5">
                <Home className="w-4 h-4" /> Accueil
              </span>
            </NavLink>

            <NavLink to="/products" className={linkStyles}>
              <span className="flex items-center gap-1.5">
                <LayoutGrid className="w-4 h-4" /> Boutique
              </span>
            </NavLink>

            <NavLink to="/checkout" className={linkStyles}>
              <span className="flex items-center gap-1.5">
                <CreditCard className="w-4 h-4" /> Paiement
              </span>
            </NavLink>

            {user?.role === "seller" && (
              <NavLink to="/admin" className={linkStyles}>
                <span className="flex items-center gap-1.5 text-primary">
                  <Sliders className="w-4 h-4" /> Dashboard
                </span>
              </NavLink>
            )}
          </div>
        </div>
        {/* RIGHT */}
        <div className="navbar-end gap-1 md:gap-2">
          {/* CURRENCY */}
          <div className="hidden sm:flex items-center gap-1 bg-base-200 px-2 py-1 rounded-full text-xs">
            <Globe className="w-3 h-3" />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-transparent outline-none font-bold text-primary"
            >
              <option value="€">€</option>
              <option value="$">$</option>
              <option value="FCFA">FCFA</option>
            </select>
          </div>

          {/* CART */}
          <Link to="/checkout" className="btn btn-ghost btn-circle relative">
            <ShoppingCart className="w-5 h-5 text-primary" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 badge badge-xs badge-secondary">
                {totalItems}
              </span>
            )}
          </Link>

          {/* AUTH */}
          {!user ? (
            <Link to="/auth" className="btn btn-primary btn-xs md:btn-sm">
              Login
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-2 bg-base-200 px-2 py-1 rounded-lg">
              {user.role === "seller" ? (
                <Store className="w-4 h-4 text-primary" />
              ) : (
                <User className="w-4 h-4" />
              )}
              <button onClick={handleLogout} className="btn btn-ghost btn-xs">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed inset-0 z-50 flex transition-all duration-500 ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* BACKDROP */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* SIDEBAR */}
        <div
          className={`relative bg-base-100 w-72 h-full shadow-xl p-5 flex flex-col gap-4 transform transition-transform duration-500 ease-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* CLOSE */}
          <button onClick={() => setIsOpen(false)} className="self-end">
            <X />
          </button>

          {/* ✅ AJOUTS ICÔNES : Liens du menu mobile */}
          <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3 font-semibold text-base-content hover:text-primary transition-colors py-1">
            <Home className="w-5 h-5 text-zinc-500" /> Accueil
          </Link>
          <Link to="/products" onClick={() => setIsOpen(false)} className="flex items-center gap-3 font-semibold text-base-content hover:text-primary transition-colors py-1">
            <LayoutGrid className="w-5 h-5 text-zinc-500" /> Boutique
          </Link>
          <Link to="/cart" onClick={() => setIsOpen(false)} className="flex items-center gap-3 font-semibold text-base-content hover:text-primary transition-colors py-1">
            <ShoppingCart className="w-5 h-5 text-zinc-500" /> Panier ({totalItems})
          </Link>
          {/* <Link to="/checkout" onClick={() => setIsOpen(false)} className="flex items-center gap-3 font-semibold text-base-content hover:text-primary transition-colors py-1">
            <CreditCard className="w-5 h-5 text-zinc-500" /> Paiement
          </Link> */}

          {user?.role === "seller" && (
            <Link to="/admin" onClick={() => setIsOpen(false)} className="flex items-center gap-3 font-semibold text-primary transition-colors py-1">
              <Sliders className="w-5 h-5" /> Dashboard
            </Link>
          )}

          {/* Currency mobile */}
          <div className="mt-4">
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="select select-bordered w-full"
            >
              <option value="€">EUR</option>
              <option value="$">USD</option>
              <option value="FCFA">FCFA</option>
            </select>
          </div>

          {/* Auth mobile */}
          {!user ? (
            <Link to="/auth" className="btn btn-primary w-full mt-4">
              Login / Sign up
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="btn btn-error w-full mt-4"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;