import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  Send,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const linkHover = {
    hover: {
      x: 6,
      color: "var(--color-secondary)",
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <footer className="relative bg-zinc-950 text-zinc-300 border-t border-zinc-800 pt-20 pb-10 overflow-hidden">
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[--color-primary]/10 blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-500/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        {/* NEWSLETTER */}
        <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 mb-20 shadow-2xl">
          <div>
            <h3 className="text-2xl font-black text-white">
              Recevez les opportunités d’export
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
              Artisanat, cosmétiques bio et produits locaux directement du
              Congo.
            </p>
          </div>

          <form className="flex gap-3 w-full lg:w-auto">
            <div className="relative w-full sm:w-80">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                type="email"
                placeholder="Votre email"
                className="input w-full pl-12 bg-zinc-900 border-zinc-700 text-white rounded-xl"
              />
            </div>
            <button className="btn bg-[--color-secondary] border-none text-black font-bold rounded-xl">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-20">
          {/* BRAND */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-white">
              AFRILINK<span className="text-[--color-secondary]">EXPORT</span>
            </h2>

            <p className="text-sm text-zinc-400">
              Marketplace dédiée à l’exportation des produits africains vers le
              monde.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3">
              {["facebook", "instagram", "linkedin", "whatsapp"].map(
                (social) => (
                  <motion.a
                    key={social}
                    whileHover={{ scale: 1.15 }}
                    className="p-2.5 bg-zinc-800 rounded-xl border border-zinc-700 hover:bg-[--color-primary]"
                  >
                    <img
                      src={`/icons/${social}.webp`}
                      alt={social}
                      className="w-5 h-5"
                    />
                  </motion.a>
                ),
              )}
            </div>
          </div>

          {/* BOUTIQUE */}
          <div>
            <h4 className="footer-title">Boutique</h4>
            <ul className="space-y-2 text-sm">
              {["Artisanat", "Cosmétiques", "Nouveautés", "Top ventes"].map(
                (item) => (
                  <motion.li key={item} variants={linkHover} whileHover="hover">
                    <Link to="/products" className="flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" />
                      {item}
                    </Link>
                  </motion.li>
                ),
              )}
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h4 className="footer-title">Entreprise</h4>
            <ul className="space-y-2 text-sm">
              {["Accueil", "Boutique", "Paiements", "Conditions"].map(
                (item) => (
                  <motion.li key={item} variants={linkHover} whileHover="hover">
                    <Link to={`/${item === "Boutique" ? "products" : "checkout"}`} className="flex items-center gap-2"> ²
                      <ArrowRight className="w-3 h-3" />
                      {item}
                    </Link>
                  </motion.li>
                ),
              )}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="space-y-3 text-sm">
            <h4 className="footer-title">Contact</h4>

            <div className="flex gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              Brazzaville, Congo
            </div>

            <div className="flex gap-2">
              <Phone className="w-4 h-4 text-primary" />
              +242 XX XXX XXXX
            </div>

            <div className="flex gap-2">
              <Mail className="w-4 h-4 text-secondary" />
              contact@afrilink.com
            </div>

            <div className="flex items-center gap-2 bg-zinc-800 px-3 py-1 rounded-lg text-xs w-fit mt-2">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              Paiements sécurisés
            </div>
          </div>
        </div>

        {/* PAIEMENTS */}
        <div className="flex flex-col items-center gap-4 border-t border-zinc-800 pt-8">
          <span className="text-xs text-zinc-500 uppercase tracking-wider">
            Moyens de paiement acceptés
          </span>

          <div className="flex flex-wrap justify-center gap-4 items-center">
            {/* TES IMAGES */}
            <img src="/payments/mtn.jfif" className="h-6" />
            <img src="/payments/airtel.jfif" className="h-6" />

            {/* INTERNATIONAUX */}
            <img src="/payments/visa.png" className="h-6" />
            <img src="/payments/paypal.png" className="h-6" />
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="text-center text-xs text-zinc-500 mt-6">
          © {currentYear} Afrilink Export — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}

export default Footer;
