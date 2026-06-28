// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   BarChart3,
//   Store,
//   PackagePlus,
//   Plus,
//   ImageIcon,
//   X,
//   DollarSign,
//   TrendingUp,
//   Users,
//   Truck,
//   CheckCircle2,
//   ShieldAlert,
// } from "lucide-react";
// import { useCurrency, useCart } from "../context/CartContext";

// export default function Dashboard() {
//   const { currency, exchangeRate } = useCurrency();
//   const { user } = useCart(); // Récupération de l'utilisateur connecté pour personnaliser l'espace

//   // État local pour le formulaire d'ajout de produit avec gestion d'image
//   const [newProduct, setNewProduct] = useState({
//     name: "",
//     price: "",
//     category: "Cosmétiques",
//     origin: "",
//     description: "",
//     image: null, // Stocke l'URL locale temporaire du fichier
//   });

//   const [successMessage, setSuccessMessage] = useState("");

//   // Convertisseur de prix dynamique pour les indicateurs de performance
//   const formatPrice = (amountInUsd) => {
//     return (
//       (amountInUsd * exchangeRate).toLocaleString(undefined, {
//         maximumFractionDigits: currency === "FCFA" ? 0 : 2,
//       }) +
//       " " +
//       currency
//     );
//   };

//   // Prise en charge du fichier photo et génération de l'aperçu
//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setNewProduct({
//         ...newProduct,
//         image: URL.createObjectURL(file), // Crée une URL d'aperçu locale
//       });
//     }
//   };

//   // Soumission fictive du formulaire d'ajout
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!newProduct.name || !newProduct.price) return;

//     setSuccessMessage(
//       `Le produit "${newProduct.name}" a été configuré avec son visuel et soumis pour validation.`,
//     );
//     setNewProduct({
//       name: "",
//       price: "",
//       category: "Cosmétiques",
//       origin: "",
//       description: "",
//       image: null,
//     });

//     setTimeout(() => setSuccessMessage(""), 4000);
//   };

//   // Indicateurs de performance théoriques (Section 7)
//   const kpiData = [
//     {
//       title: "GMV (Volume d'affaires)",
//       value: formatPrice(2150),
//       change: "+14.2% ce mois",
//       icon: DollarSign,
//       color: "text-emerald-400",
//       bg: "bg-emerald-500/5 border-emerald-500/10",
//     },
//     {
//       title: "Taux de Conversion",
//       value: "2.42 %",
//       change: "Objectif de plateforme: 3.0%",
//       icon: TrendingUp,
//       color: "text-cyan-400",
//       bg: "bg-cyan-500/5 border-cyan-500/10",
//     },
//     {
//       title: "CAC (Coût d'Acq. Client)",
//       value: formatPrice(7.5),
//       change: "-5% vs mois dernier",
//       icon: Users,
//       color: "text-violet-400",
//       bg: "bg-violet-500/5 border-violet-500/10",
//     },
//     {
//       title: "OTD (Livraison à temps)",
//       value: "94.6 %",
//       change: "Flux logistique optimal",
//       icon: Truck,
//       color: "text-amber-400",
//       bg: "bg-amber-500/5 border-amber-500/10",
//     },
//   ];

//   // Liste de suivi de l'écosystème multi-vendeurs
//   const sellers = [
//     {
//       id: 1,
//       name: user?.name ? `${user.name} (Vous)` : "Votre Boutique",
//       region: "Production Locale",
//       products: 0,
//       rating: 5.0,
//       status: "Actif",
//     },
//     {
//       id: 2,
//       name: "Coopérative Éthique de Femmes",
//       region: "Afrique de l'Ouest",
//       products: 12,
//       rating: 4.8,
//       status: "Actif",
//     },
//     {
//       id: 3,
//       name: "Atelier du Maître Sculpteur",
//       region: "Production Régionale",
//       products: 5,
//       rating: 5.0,
//       status: "Actif",
//     },
//   ];

//   return (
//     <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans pb-20">
//       {/* BANDEAU DE CONTRAT ÉCONOMIQUE (RAPPEL DES 15%) */}
//       <div className="bg-gradient-to-r from-cyan-950/40 via-zinc-900 to-zinc-900 border-b border-zinc-800 text-xs py-2.5 px-4">
//         <div className="max-w-7xl mx-auto flex items-center gap-2 text-zinc-400 font-medium">
//           <ShieldAlert className="w-4 h-4 text-cyan-400 flex-shrink-0" />
//           <span>
//             Statut du compte :{" "}
//             <strong className="text-white">Partenaire Certifié</strong> — Modèle
//             de frais appliqué :{" "}
//             <strong className="text-cyan-400">15% de commission</strong> sur les
//             ventes complétées.
//           </span>
//         </div>
//       </div>

//       {/* HEADER */}
//       <div className="border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
//           <div className="flex items-center gap-3">
//             <div className="p-2.5 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-cyan-400">
//               <BarChart3 className="w-6 h-6" />
//             </div>
//             <div>
//               <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
//                 Centre de Contrôle Vendeur
//               </h1>
//               <p className="text-zinc-400 text-xs sm:text-sm">
//                 Gérez vos articles, analysez vos flux financiers et suivez vos
//                 performances.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
//         {/* GRILLE DES KPI */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//           {kpiData.map((kpi, idx) => {
//             const Icon = kpi.icon;
//             return (
//               <motion.div
//                 key={idx}
//                 initial={{ opacity: 0, y: 15 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: idx * 0.05 }}
//                 className={`p-5 rounded-2xl border ${kpi.bg} flex flex-col justify-between`}
//               >
//                 <div className="flex justify-between items-start">
//                   <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">
//                     {kpi.title}
//                   </span>
//                   <Icon className={`w-4 h-4 ${kpi.color}`} />
//                 </div>
//                 <div className="mt-4">
//                   <span className="text-2xl font-black tracking-tight text-white">
//                     {kpi.value}
//                   </span>
//                   <p className="text-[11px] font-medium text-zinc-500 mt-0.5">
//                     {kpi.change}
//                   </p>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>

//         {/* WORKFLOW DE CONFIGURATION ET SUIVI ARTISANAL */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
//           {/* COMPOSANT FORMULAIRE D'AJOUT + COUVERTURE MEDIA (7/12) */}
//           <div className="lg:col-span-7 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
//             <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
//               <PackagePlus className="w-4 h-4 text-cyan-400" />
//               <h2 className="text-sm font-black uppercase tracking-wider text-white">
//                 Publier un nouvel article
//               </h2>
//             </div>

//             {successMessage && (
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-medium flex items-start gap-2"
//               >
//                 <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
//                 <span>{successMessage}</span>
//               </motion.div>
//             )}

//             <form onSubmit={handleSubmit} className="space-y-4 text-xs">
//               {/* CHAMP D'AJOUT ET DE PRÉVISUALISATION PHOTO MULTIMÉDIA */}
//               <div className="space-y-1.5">
//                 <label className="text-zinc-400 font-semibold">
//                   Photo ou visuel du produit *
//                 </label>

//                 {newProduct.image ? (
//                   <div className="relative w-full h-44 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 group">
//                     <img
//                       src={newProduct.image}
//                       alt="Aperçu du produit"
//                       className="w-full h-full object-cover"
//                     />
//                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-200 flex items-center justify-center">
//                       <p className="text-white text-[11px] font-bold">
//                         Image chargée
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       onClick={() =>
//                         setNewProduct({ ...newProduct, image: null })
//                       }
//                       className="absolute top-2.5 right-2.5 p-1.5 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-300 hover:text-red-400 rounded-xl border border-zinc-800 transition"
//                     >
//                       <X className="w-4 h-4" />
//                     </button>
//                   </div>
//                 ) : (
//                   <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 rounded-xl cursor-pointer transition p-4">
//                     <div className="flex flex-col items-center justify-center text-center gap-1.5">
//                       <ImageIcon className="w-6 h-6 text-zinc-600" />
//                       <p className="text-zinc-300 font-bold">
//                         Sélectionner une photo
//                       </p>
//                       <p className="text-zinc-600 text-[10px]">
//                         Glissez un fichier PNG, JPG ou JPEG (Max 5 Mo)
//                       </p>
//                     </div>
//                     <input
//                       type="file"
//                       accept="image/*"
//                       onChange={handleImageChange}
//                       className="hidden"
//                     />
//                   </label>
//                 )}
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Nom de l'article *
//                   </label>
//                   <input
//                     type="text"
//                     required
//                     placeholder="Ex: Beurre de Mangue Sauvage"
//                     value={newProduct.name}
//                     onChange={(e) =>
//                       setNewProduct({ ...newProduct, name: e.target.value })
//                     }
//                     className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500 transition"
//                   />
//                 </div>
//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Prix de base (USD) *
//                   </label>
//                   <input
//                     type="number"
//                     required
//                     placeholder="Ex: 20"
//                     value={newProduct.price}
//                     onChange={(e) =>
//                       setNewProduct({ ...newProduct, price: e.target.value })
//                     }
//                     className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500 transition"
//                   />
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Catégorie d'article
//                   </label>
//                   <select
//                     value={newProduct.category}
//                     onChange={(e) =>
//                       setNewProduct({ ...newProduct, category: e.target.value })
//                     }
//                     className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-300 focus:outline-none focus:border-cyan-500 transition"
//                   >
//                     <option value="Cosmétiques">Cosmétiques</option>
//                     <option value="Artisanat">Artisanat</option>
//                   </select>
//                 </div>
//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Localité / Origine
//                   </label>
//                   <input
//                     type="text"
//                     placeholder="Ex: Pointe-Noire, Congo"
//                     value={newProduct.origin}
//                     onChange={(e) =>
//                       setNewProduct({ ...newProduct, origin: e.target.value })
//                     }
//                     className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500 transition"
//                   />
//                 </div>
//               </div>

//               <div className="space-y-1.5">
//                 <label className="text-zinc-400 font-semibold">
//                   Description &amp; Transparence chaîne de valeur
//                 </label>
//                 <textarea
//                   rows="2"
//                   placeholder="Histoire du produit, matières premières utilisées, détails éthiques..."
//                   value={newProduct.description}
//                   onChange={(e) =>
//                     setNewProduct({
//                       ...newProduct,
//                       description: e.target.value,
//                     })
//                   }
//                   className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500 transition resize-none"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/5 mt-2"
//               >
//                 <Plus className="w-4 h-4" /> Soumettre l'article à l'écosystème
//               </button>
//             </form>
//           </div>

//           {/* TRAÇABILITÉ MULTI-VENDEURS (5/12) */}
//           <div className="lg:col-span-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
//             <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
//               <Store className="w-4 h-4 text-cyan-400" />
//               <h2 className="text-sm font-black uppercase tracking-wider text-white">
//                 Réseau des Vendeurs Actifs
//               </h2>
//             </div>

//             <div className="space-y-3">
//               {sellers.map((seller) => (
//                 <div
//                   key={seller.id}
//                   className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-xl flex items-center justify-between gap-3 text-xs"
//                 >
//                   <div className="space-y-0.5">
//                     <p className="font-bold text-white leading-tight">
//                       {seller.name}
//                     </p>
//                     <p className="text-[10px] text-zinc-500 font-medium">
//                       {seller.region} • {seller.products} articles
//                     </p>
//                   </div>

//                   <div className="flex flex-col items-end gap-1 flex-shrink-0">
//                     <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase">
//                       {seller.status}
//                     </span>
//                     <span className="text-[10px] text-amber-400 font-black">
//                       ★ {seller.rating}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="p-3 bg-zinc-950/40 rounded-xl border border-zinc-800/60 text-[11px] text-zinc-500 leading-relaxed font-medium">
//               💡{" "}
//               <span className="text-zinc-400 font-bold">
//                 Rappel gouvernance :
//               </span>{" "}
//               Ce tableau simule le cloisonnement et la supervision par
//               l'administrateur de l'ensemble des entités et artisans de la
//               marketplace.
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }






import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BarChart3,
  Store,
  PackagePlus,
  Plus,
  ImageIcon,
  X,
  DollarSign,
  TrendingUp,
  Users,
  Truck,
  CheckCircle2,
  ShieldAlert,
  Package,
  MapPin,
  Calendar
} from "lucide-react";
import { useCurrency, useCart } from "../context/CartContext";
// Importation des composants Recharts pour un vrai graphique moderne
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function Dashboard() {
  const { currency, exchangeRate } = useCurrency();
  const { user } = useCart();
  const navigate = useNavigate();

  // 🛡️ SÉCURITÉ : Redirection immédiate si pas connecté ou pas vendeur
  useEffect(() => {
    if (!user || user.role !== "seller") {
      navigate("/auth");
    }
  }, [user, navigate]);

  // Base de données locale de produits (simule l'ajout direct en boutique)
  const [myProducts, setMyProducts] = useState([
    {
      id: 101,
      name: "Huile pure d'Avocat Bio",
      price: 15,
      category: "Cosmétiques",
      origin: "Mvouti, Congo",
      description: "Pressée à froid de manière traditionnelle.",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=500&auto=format&fit=cover"
    }
  ]);

  // Données mockées pour le graphique de progression (Volume d'affaires mensuel)
  const chartData = [
    { name: "Jan", Ventes: 1200 },
    { name: "Fév", Ventes: 1500 },
    { name: "Mar", Ventes: 1300 },
    { name: "Avr", Ventes: 1800 },
    { name: "Mai", Ventes: 2400 },
    { name: "Juin", Ventes: 2150 },
  ];

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "Cosmétiques",
    origin: "",
    description: "",
    image: null,
  });

  const [successMessage, setSuccessMessage] = useState("");

  const formatPrice = (amountInUsd) => {
    return (
      (amountInUsd * exchangeRate).toLocaleString(undefined, {
        maximumFractionDigits: currency === "FCFA" ? 0 : 2,
      }) +
      " " +
      currency
    );
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProduct({
        ...newProduct,
        image: URL.createObjectURL(file),
      });
    }
  };

  // Soumission réelle dans l'état local
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;

    const productToAdd = {
      id: Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      origin: newProduct.origin || "Non spécifié",
      description: newProduct.description || "Aucune description fournie.",
      image: newProduct.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=cover",
    };

    // Ajout dynamique au tableau
    setMyProducts([productToAdd, ...myProducts]);

    setSuccessMessage(
      `Le produit "${newProduct.name}" a été ajouté avec succès à votre catalogue d'exportation.`,
    );

    setNewProduct({
      name: "",
      price: "",
      category: "Cosmétiques",
      origin: "",
      description: "",
      image: null,
    });

    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const kpiData = [
    {
      title: "GMV (Volume d'affaires)",
      value: formatPrice(2150),
      change: "+14.2% ce mois",
      icon: DollarSign,
      color: "text-emerald-400",
      bg: "bg-emerald-500/5 border-emerald-500/10",
    },
    {
      title: "Taux de Conversion",
      value: "2.42 %",
      change: "Objectif de plateforme: 3.0%",
      icon: TrendingUp,
      color: "text-cyan-400",
      bg: "bg-cyan-500/5 border-cyan-500/10",
    },
    {
      title: "CAC (Coût d'Acq. Client)",
      value: formatPrice(7.5),
      change: "-5% vs mois dernier",
      icon: Users,
      color: "text-violet-400",
      bg: "bg-violet-500/5 border-violet-500/10",
    },
    {
      title: "OTD (Livraison à temps)",
      value: "94.6 %",
      change: "Flux logistique optimal",
      icon: Truck,
      color: "text-amber-400",
      bg: "bg-amber-500/5 border-amber-500/10",
    },
  ];

  const sellers = [
    {
      id: 1,
      name: user?.name ? `${user.name} (Vous)` : "Votre Boutique",
      region: "Production Locale",
      products: myProducts.length,
      rating: 5.0,
      status: "Actif",
    },
    {
      id: 2,
      name: "Coopérative Éthique de Femmes",
      region: "Afrique de l'Ouest",
      products: 12,
      rating: 4.8,
      status: "Actif",
    },
    {
      id: 3,
      name: "Atelier du Maître Sculpteur",
      region: "Production Régionale",
      products: 5,
      rating: 5.0,
      status: "Actif",
    },
  ];

  if (!user || user.role !== "seller") return null;

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans pb-20">
      {/* BANDEAU DE CONTRAT ÉCONOMIQUE */}
      <div className="bg-gradient-to-r from-cyan-950/40 via-zinc-900 to-zinc-900 border-b border-zinc-800 text-xs py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-zinc-400 font-medium">
          <ShieldAlert className="w-4 h-4 text-cyan-400 flex-shrink-0" />
          <span>
            Statut du compte : <strong className="text-white">Partenaire Certifié</strong> — Modèle de frais appliqué : <strong className="text-cyan-400">15% de commission</strong> sur les ventes complétées.
          </span>
        </div>
      </div>

      {/* HEADER */}
      <div className="border-b border-zinc-800 bg-zinc-900/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500/10 rounded-xl border border-cyan-500/20 text-cyan-400">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Centre de Contrôle Vendeur
              </h1>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Gérez vos articles, analysez vos flux financiers et suivez vos performances d'exportation.
              </p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 space-y-8">
        {/* GRILLE DES KPI */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpiData.map((kpi, idx) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`p-5 rounded-2xl border ${kpi.bg} flex flex-col justify-between`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs text-zinc-400 font-bold tracking-wide uppercase">
                    {kpi.title}
                  </span>
                  <Icon className={`w-4 h-4 ${kpi.color}`} />
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-black tracking-tight text-white">
                    {kpi.value}
                  </span>
                  <p className="text-[11px] font-medium text-zinc-500 mt-0.5">
                    {kpi.change}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 📊 SECTION GRAPHIQUE DE PROGRESSION DES VENTES */}
        <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 pb-4 border-b border-zinc-800 mb-6">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-black uppercase tracking-wider text-white">
              Analyse de Croissance du Volume d'Affaires
            </h2>
          </div>
          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" h="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" opacity={0.5} />
                <XAxis dataKey="name" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#09090b", borderColor: "#27272a", borderRadius: "12px", color: "#fff" }}
                  formatter={(value) => [formatPrice(value), "Ventes"]}
                />
                <Area type="monotone" dataKey="Ventes" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* WORKFLOW FORMULAIRE & SÉCURITÉ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* COMPOSANT FORMULAIRE D'AJOUT (7/12) */}
          <div className="lg:col-span-7 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
              <PackagePlus className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-black uppercase tracking-wider text-white">
                Publier un nouvel article
              </h2>
            </div>

            {successMessage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs font-medium flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>{successMessage}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* IMAGE MULTIMÉDIA */}
              <div className="space-y-1.5">
                <label className="text-zinc-400 font-semibold">Photo ou visuel du produit *</label>
                {newProduct.image ? (
                  <div className="relative w-full h-44 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 group">
                    <img src={newProduct.image} alt="Aperçu" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setNewProduct({ ...newProduct, image: null })}
                      className="absolute top-2.5 right-2.5 p-1.5 bg-zinc-950/80 hover:bg-zinc-900 text-zinc-300 hover:text-red-400 rounded-xl border border-zinc-800 transition"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-zinc-800 hover:border-zinc-700 bg-zinc-950/40 rounded-xl cursor-pointer transition p-4">
                    <div className="flex flex-col items-center justify-center text-center gap-1.5">
                      <ImageIcon className="w-6 h-6 text-zinc-600" />
                      <p className="text-zinc-300 font-bold">Sélectionner une photo</p>
                      <p className="text-zinc-600 text-[10px]">PNG, JPG ou JPEG (Max 5 Mo)</p>
                    </div>
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </label>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Nom de l'article *</label>
                  <input
                    type="text" required placeholder="Ex: Beurre de Mangue"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Prix de base (USD) *</label>
                  <input
                    type="number" required placeholder="Ex: 20"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Catégorie d'article</label>
                  <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-300 focus:outline-none focus:border-cyan-500"
                  >
                    <option value="Cosmétiques">Cosmétiques</option>
                    <option value="Artisanat">Artisanat</option>
                    <option value="Alimentation">Alimentation Éthique</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">Localité / Origine</label>
                  <input
                    type="text" placeholder="Ex: Pointe-Noire, Congo"
                    value={newProduct.origin}
                    onChange={(e) => setNewProduct({ ...newProduct, origin: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-zinc-400 font-semibold">Description &amp; Transparence chaîne de valeur</label>
                <textarea
                  rows="2" placeholder="Histoire du produit, détails éthiques..."
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500 resize-none"
                />
              </div>

              <button type="submit" className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg shadow-cyan-500/5 mt-2">
                <Plus className="w-4 h-4" /> Soumettre l'article à l'écosystème
              </button>
            </form>
          </div>

          {/* TRAÇABILITÉ MULTI-VENDEURS (5/12) */}
          <div className="lg:col-span-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-zinc-800">
              <Store className="w-4 h-4 text-cyan-400" />
              <h2 className="text-sm font-black uppercase tracking-wider text-white">
                Réseau des Vendeurs Actifs
              </h2>
            </div>

            <div className="space-y-3">
              {sellers.map((seller) => (
                <div key={seller.id} className="p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-xl flex items-center justify-between gap-3 text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-white leading-tight">{seller.name}</p>
                    <p className="text-[10px] text-zinc-500 font-medium">{seller.region} • {seller.products} articles</p>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-black tracking-wide uppercase">{seller.status}</span>
                    <span className="text-[10px] text-amber-400 font-black">★ {seller.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 📦 NOUVELLE SECTION : CATALOGUE DES PRODUITS EXPORTÉS EN DIRECT */}
        <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 pb-4 border-b border-zinc-800 mb-6">
            <Package className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-black uppercase tracking-wider text-white">
              Votre Catalogue d'Articles Exportés ({myProducts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {myProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-zinc-950 border border-zinc-800/80 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative h-40 w-full bg-zinc-900">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 right-2.5 bg-zinc-950/80 text-cyan-400 border border-zinc-800 font-black px-2.5 py-1 rounded-lg text-xs">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                        <span>{product.category}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" /> {product.origin}</span>
                      </div>
                      <h3 className="text-sm font-black text-white leading-tight">{product.name}</h3>
                      <p className="text-zinc-400 text-[11px] line-clamp-2 pt-1 font-medium">{product.description}</p>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-bold">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Soumis aujourd'hui</span>
                      <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/10">En ligne</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </main>
    </div>
  );
}