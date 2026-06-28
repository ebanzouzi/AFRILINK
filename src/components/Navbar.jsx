import React, { useState, useEffect } from "react";
import { ShoppingCart, Globe, Menu, Sun, Moon } from "lucide-react";

function Navbar() {
  const [currency, setCurrency] = useState("€");
  // Gestion du thème clair / sombre via DaisyUI (thèmes "light" et "dark")
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="navbar bg-base-100 shadow-md sticky top-0 z-50 px-4 md:px-8 transition-colors duration-300">
      {/* GAUCHE : MENU MOBILE & LOGO */}
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <button tabIndex={0} className="btn btn-ghost btn-circle">
            <Menu className="h-5 w-5" />
          </button>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <a>Accueil</a>
            </li>
            <li>
              <a>Boutique</a>
            </li>
            <li>
              <a>À propos</a>
            </li>
          </ul>
        </div>

        {/* LE LOGO CONFORME (Icône Réseau + Couleurs Fidèles) */}
        <div className="flex items-center gap-2 cursor-pointer select-none">
          {/* Reproduction simplifiée de l'icône circulaire de nœuds */}
          <div className="w-8 h-8 rounded-full bg-[--color-primary] flex items-center justify-center relative">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 left-1.5"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute top-1.5 right-1.5"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 left-1.5"></div>
            <div className="w-1 h-1 bg-white rounded-full absolute bottom-1.5 right-1.5"></div>
          </div>
          <div className="flex flex-col leading-tight font-sans">
            <span className="text-lg md:text-xl font-bold tracking-wider text-[--color-primary]">
              AFRILINK
            </span>
            <span className="text-sm md:text-base font-semibold tracking-widest text-[--color-secondary] -mt-1">
              EXPORT
            </span>
          </div>
        </div>
      </div>

      {/* CENTRE : NAVIGATION PC */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold gap-2">
          <li>
            <a className="text-[--color-primary] border-b-2 border-[--color-primary] rounded-none">
              Accueil
            </a>
          </li>
          <li>
            <a className="hover:text-[--color-primary]">Boutique</a>
          </li>
          <li>
            <a className="hover:text-[--color-primary]">Notre Histoire</a>
          </li>
        </ul>
      </div>

      {/* DROITE : OUTILS (Devise, Thème, Panier) */}
      <div className="navbar-end gap-2 md:gap-4">
        {/* TOGGLE MODE CLAIR / SOMBRE */}
        <button
          onClick={toggleTheme}
          className="btn btn-ghost btn-circle bg-base-200 hover:bg-base-300 btn-sm md:btn-md"
          title={theme === "light" ? "Mode Sombre" : "Mode Clair"}
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4 md:w-5 md:h-5 text-gray-700" />
          ) : (
            <Sun className="w-4 h-4 md:w-5 md:h-5 text-yellow-400" />
          )}
        </button>

        {/* SÉLECTEUR DE DEVISE */}
        <div className="flex items-center gap-1 bg-base-200 px-2 py-1 md:px-3 md:py-1.5 rounded-full text-xs md:text-sm font-medium">
          <Globe className="w-3.5 h-3.5 text-gray-500" />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-transparent border-none outline-none cursor-pointer font-bold text-[--color-primary]"
          >
            <option value="€">EUR (€)</option>
            <option value="$">USD ($)</option>
            <option value="FCFA">FCFA</option>
          </select>
        </div>

        {/* BOUTON PANIER */}
        <div className="dropdown dropdown-end">
          <button className="btn btn-ghost btn-circle relative bg-base-200 hover:bg-base-300 btn-sm md:btn-md">
            <ShoppingCart className="h-4 h-4 md:w-5 md:h-5 text-[--color-primary]" />
            <span className="badge badge-xs md:badge-sm badge-secondary absolute -top-1 -right-1 font-bold">
              0
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
