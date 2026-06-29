// import React, { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useCart, useCurrency } from "../context/CartContext";
// import {
//   ArrowLeft,
//   CreditCard,
//   Phone,
//   CheckCircle2,
//   Loader2,
//   ShoppingBag,
//   ShieldCheck,
//   Smartphone,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";

// export default function Checkout() {
//   const { cart, totalItems, clearCart } = useCart();
//   const { currency, exchangeRate } = useCurrency();
//   const navigate = useNavigate();

//   // États pour le formulaire et la simulation
//   const [paymentMethod, setPaymentMethod] = useState("momo_mtn"); // momo_mtn | momo_airtel | momo_orange | card
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [cardName, setCardName] = useState("");
//   const [cardNumber, setCardNumber] = useState("");
//   const [loadingStep, setLoadingStep] = useState("idle"); // idle | processing | waiting_push | success

//   // Calculs des prix dynamiques
//   const subtotal = cart.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0,
//   );
//   const shippingFee = subtotal > 0 ? 5 : 0; // Faux frais de livraison (ex: 5€)
//   const totalAmount = subtotal + shippingFee;

//   // Formater les prix proprement selon la devise active
//   const formatPrice = (amount) => {
//     return (
//       (amount * exchangeRate).toLocaleString(undefined, {
//         minimumFractionDigits: currency === "FCFA" ? 0 : 2,
//         maximumFractionDigits: currency === "FCFA" ? 0 : 2,
//       }) +
//       " " +
//       currency
//     );
//   };

//   // Gestion de la simulation de paiement
//   const handlePaymentSubmit = (e) => {
//     e.preventDefault();
//     if (cart.length === 0) return;

//     // Étape 1 : Connexion à la passerelle (Faux chargement)
//     setLoadingStep("processing");

//     setTimeout(() => {
//       if (paymentMethod.startsWith("momo_")) {
//         // Étape 2 : Si c'est du Mobile Money, on simule l'attente du code PIN sur le téléphone
//         setLoadingStep("waiting_push");

//         setTimeout(() => {
//           // Étape 3 : Succès total
//           setLoadingStep("success");
//           clearCart(); // On vide le panier comme un vrai backend
//         }, 4000); // Laisse 4 secondes pour que le jury lise le message Push !
//       } else {
//         // Si c'est par carte, traitement direct
//         setLoadingStep("success");
//         clearCart();
//       }
//     }, 2000);
//   };

//   // Liste des méthodes de Mobile Money pour la présentation locale
//   const momoMethods = [
//     {
//       id: "momo_mtn",
//       name: "MTN MoMo",
//       color: "border-amber-400 bg-amber-400/10 text-amber-400",
//       logo: "🟡",
//     },
//     {
//       id: "momo_airtel",
//       name: "Airtel Money",
//       color: "border-red-500 bg-red-500/10 text-red-500",
//       logo: "🔴",
//     },
//     {
//       id: "momo_orange",
//       name: "Orange Money",
//       color: "border-orange-500 bg-orange-500/10 text-orange-500",
//       logo: "🟠",
//     },
//   ];

//   return (
//     <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans relative overflow-hidden pb-12">
//       {/* ══════════════════════════════════
//           OVERLAY DE SIMULATION (L'EFFET WAOUH)
//       ══════════════════════════════════ */}
//       <AnimatePresence>
//         {loadingStep !== "idle" && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[200] flex flex-col items-center justify-center p-4 text-center"
//           >
//             <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-6">
//               {/* Étape : Traitement initial */}
//               {loadingStep === "processing" && (
//                 <motion.div
//                   key="processing"
//                   initial={{ scale: 0.9 }}
//                   animate={{ scale: 1 }}
//                   className="py-6 flex flex-col items-center gap-4"
//                 >
//                   <Loader2 className="w-14 h-14 text-cyan-400 animate-spin" />
//                   <h3 className="text-xl font-black text-white">
//                     Connexion sécurisée...
//                   </h3>
//                   <p className="text-zinc-400 text-sm">
//                     Initialisation de la passerelle de paiement chiffrée SSL.
//                   </p>
//                 </motion.div>
//               )}

//               {/* Étape : Attente de la validation Mobile Money */}
//               {loadingStep === "waiting_push" && (
//                 <motion.div
//                   key="waiting_push"
//                   initial={{ opacity: 0, y: 10 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="py-4 flex flex-col items-center gap-4"
//                 >
//                   <div className="relative">
//                     <Smartphone className="w-16 h-16 text-cyan-400 animate-bounce" />
//                     <span className="absolute -top-1 -right-1 bg-cyan-500 text-black text-[10px] font-black px-1.5 py-0.5 rounded-full animate-pulse">
//                       PIN
//                     </span>
//                   </div>
//                   <h3 className="text-xl font-black text-white">
//                     Notification Push Envoyée !
//                   </h3>
//                   <p className="text-zinc-300 text-sm font-medium bg-zinc-950/60 p-3 rounded-xl border border-zinc-800">
//                     Tapez votre code secret{" "}
//                     <span className="text-cyan-400 font-bold">*128#</span> ou
//                     validez l'invite sur le téléphone lié au{" "}
//                     <span className="text-white font-mono">{phoneNumber}</span>{" "}
//                     pour approuver le débit de{" "}
//                     <span className="text-emerald-400 font-bold">
//                       {formatPrice(totalAmount)}
//                     </span>
//                     .
//                   </p>
//                   <p className="text-zinc-500 text-xs animate-pulse">
//                     En attente du signal réseau de l'opérateur...
//                   </p>
//                 </motion.div>
//               )}

//               {/* Étape : Paiement Réussi avec succès */}
//               {loadingStep === "success" && (
//                 <motion.div
//                   key="success"
//                   initial={{ scale: 0.8, opacity: 0 }}
//                   animate={{ scale: 1, opacity: 1 }}
//                   transition={{ type: "spring" }}
//                   className="py-4 flex flex-col items-center gap-4"
//                 >
//                   <CheckCircle2 className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]" />
//                   <h3 className="text-2xl font-black text-white tracking-tight">
//                     Paiement Accepté !
//                   </h3>
//                   <p className="text-zinc-400 text-sm">
//                     Votre commande a été enregistrée avec succès. Un reçu
//                     électronique vous a été envoyé.
//                   </p>

//                   <div className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 text-left font-mono text-xs text-zinc-400 space-y-1">
//                     <p>
//                       <span className="text-zinc-600">ID TRANSACTION :</span>{" "}
//                       ALX-{Math.floor(Math.random() * 9000000 + 1000000)}
//                     </p>
//                     <p>
//                       <span className="text-zinc-600">STATUT BBD :</span> 200 OK
//                       (COMMANDE_VALIDÉE)
//                     </p>
//                     <p>
//                       <span className="text-zinc-600">MONTANT PAYÉ :</span>{" "}
//                       {formatPrice(totalAmount)}
//                     </p>
//                   </div>

//                   <button
//                     onClick={() => navigate("/products")}
//                     className="w-full mt-2 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl text-sm transition shadow-lg shadow-cyan-500/10"
//                   >
//                     Retourner à la boutique
//                   </button>
//                 </motion.div>
//               )}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* ══════════════════════════════════
//           CONTENU PRINCIPAL DE LA PAGE
//       ══════════════════════════════════ */}
//       {/* Mini Top Bar */}
//       <div className="border-b border-zinc-900 bg-zinc-900/20 backdrop-blur-md sticky top-0 z-40">
//         <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
//           <Link
//             to="/products"
//             className="flex items-center gap-2 text-zinc-400 hover:text-white transition text-xs font-bold uppercase tracking-wider"
//           >
//             <ArrowLeft className="w-4 h-4" /> Boutique
//           </Link>
//           <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-medium">
//             <ShieldCheck className="w-4 h-4 text-emerald-500" /> Passerelle de
//             simulation sécurisée
//           </div>
//         </div>
//       </div>

//       <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
//         {/* COLONNE GAUCHE : FORMULAIRES DE PAIEMENT (7/12) */}
//         <div className="lg:col-span-7 space-y-6">
//           <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl">
//             <h2 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
//               <span className="text-cyan-400">01.</span> Mode de Règlement
//             </h2>
//             <p className="text-zinc-400 text-xs mt-1 mb-6">
//               Sélectionnez le canal de paiement local ou international pour
//               votre démo.
//             </p>

//             {/* Onglets de types de paiement */}
//             <div className="grid grid-cols-2 gap-3 mb-6">
//               <button
//                 type="button"
//                 onClick={() => setPaymentMethod("momo_mtn")}
//                 className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
//                   paymentMethod.startsWith("momo_")
//                     ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
//                     : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
//                 }`}
//               >
//                 <Smartphone className="w-5 h-5" />
//                 Mobile Money
//               </button>
//               <button
//                 type="button"
//                 onClick={() => setPaymentMethod("card")}
//                 className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
//                   paymentMethod === "card"
//                     ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
//                     : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
//                 }`}
//               >
//                 <CreditCard className="w-5 h-5" />
//                 Carte Bancaire
//               </button>
//             </div>

//             {/* Formulaire Dynamique */}
//             <form onSubmit={handlePaymentSubmit} className="space-y-4">
//               {/* SOUS-OPTION : SÉLECTION DES OPÉRATEURS MOMO */}
//               <AnimatePresence mode="wait">
//                 {paymentMethod.startsWith("momo_") ? (
//                   <motion.div
//                     key="momo-form"
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     className="space-y-4 overflow-hidden"
//                   >
//                     <label className="text-xs font-bold text-zinc-400 block mb-2 uppercase tracking-wide">
//                       Choisir l'opérateur réseau :
//                     </label>
//                     <div className="grid grid-cols-3 gap-2">
//                       {momoMethods.map((m) => (
//                         <button
//                           key={m.id}
//                           type="button"
//                           onClick={() => setPaymentMethod(m.id)}
//                           className={`p-3 rounded-xl border text-center font-bold text-xs flex flex-col items-center gap-1.5 transition-all ${
//                             paymentMethod === m.id
//                               ? m.color + " border-2 scale-102"
//                               : "border-zinc-800 bg-zinc-900/30 text-zinc-500 hover:border-zinc-700"
//                           }`}
//                         >
//                           <span className="text-lg">{m.logo}</span>
//                           {m.name}
//                         </button>
//                       ))}
//                     </div>

//                     <div className="pt-2">
//                       <label
//                         htmlFor="phone"
//                         className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
//                       >
//                         Numéro de téléphone lié au compte :
//                       </label>
//                       <div className="relative">
//                         <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
//                         <input
//                           id="phone"
//                           type="tel"
//                           required
//                           placeholder="Ex: 06 445 88 99"
//                           value={phoneNumber}
//                           onChange={(e) => setPhoneNumber(e.target.value)}
//                           className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-600"
//                         />
//                       </div>
//                     </div>
//                   </motion.div>
//                 ) : (
//                   /* SOUS-OPTION : CARTE BANCAIRE */
//                   <motion.div
//                     key="card-form"
//                     initial={{ opacity: 0, height: 0 }}
//                     animate={{ opacity: 1, height: "auto" }}
//                     exit={{ opacity: 0, height: 0 }}
//                     className="space-y-3 overflow-hidden"
//                   >
//                     <div>
//                       <label
//                         htmlFor="cardname"
//                         className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
//                       >
//                         Nom sur la carte :
//                       </label>
//                       <input
//                         id="cardname"
//                         type="text"
//                         required
//                         placeholder="Emmanuel Banzouzi"
//                         value={cardName}
//                         onChange={(e) => setCardName(e.target.value)}
//                         className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-700"
//                       />
//                     </div>
//                     <div>
//                       <label
//                         htmlFor="cardnum"
//                         className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
//                       >
//                         Numéro de Carte (VISA / MASTERCARD) :
//                       </label>
//                       <input
//                         id="cardnum"
//                         type="text"
//                         required
//                         maxLength={19}
//                         placeholder="4000 1234 5678 9010"
//                         value={cardNumber}
//                         onChange={(e) => setCardNumber(e.target.value)}
//                         className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-mono font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-700"
//                       />
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>

//               {/* Bouton de soumission principal */}
//               <motion.button
//                 whileHover={{ scale: 1.01 }}
//                 whileTap={{ scale: 0.99 }}
//                 type="submit"
//                 disabled={cart.length === 0}
//                 className={`w-full mt-6 py-3.5 rounded-xl font-black text-sm transition-all shadow-xl ${
//                   cart.length > 0
//                     ? "bg-cyan-500 text-black hover:bg-cyan-400 shadow-cyan-500/5"
//                     : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
//                 }`}
//               >
//                 {cart.length > 0
//                   ? `Payer ${formatPrice(totalAmount)}`
//                   : "Votre panier est vide"}
//               </motion.button>
//             </form>
//           </div>
//         </div>

//         {/* COLONNE DROITE : RÉCAPITULATIF DE LA COMMANDE (5/12) */}
//         <div className="lg:col-span-5 space-y-4">
//           <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-5 shadow-xl">
//             <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-wider mb-4">
//               <ShoppingBag className="w-4 h-4 text-cyan-400" /> Votre Panier (
//               {totalItems})
//             </h3>

//             {/* Liste scrollable des articles sélectionnés */}
//             <div className="max-h-[240px] overflow-y-auto divide-y divide-zinc-800/60 pr-1 space-y-3 mb-4">
//               {cart.length === 0 ? (
//                 <p className="text-zinc-500 text-xs py-4 text-center">
//                   Aucun article sélectionné.
//                 </p>
//               ) : (
//                 cart.map((item) => (
//                   <div
//                     key={item.id}
//                     className="flex items-center gap-3 pt-3 first:pt-0"
//                   >
//                     <div className="w-12 h-14 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 border border-zinc-700/40">
//                       {item.image ? (
//                         <img
//                           src={item.image}
//                           alt={item.name}
//                           className="w-full h-full object-cover"
//                         />
//                       ) : (
//                         <div className="w-full h-full bg-zinc-800" />
//                       )}
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <h4 className="text-xs font-bold text-white truncate">
//                         {item.name}
//                       </h4>
//                       <p className="text-[11px] text-zinc-500 mt-0.5">
//                         Quantité : {item.quantity}
//                       </p>
//                     </div>
//                     <span className="text-xs font-black text-zinc-300 flex-shrink-0">
//                       {formatPrice(item.price * item.quantity)}
//                     </span>
//                   </div>
//                 ))
//               )}
//             </div>

//             {/* Facture détaillée */}
//             <div className="border-t border-zinc-800 pt-3 space-y-2 text-xs font-medium">
//               <div className="flex justify-between text-zinc-400">
//                 <span>Sous-total articles :</span>
//                 <span className="text-zinc-200">{formatPrice(subtotal)}</span>
//               </div>
//               <div className="flex justify-between text-zinc-400">
//                 <span>Frais de livraison fixe :</span>
//                 <span className="text-zinc-200">
//                   {formatPrice(shippingFee)}
//                 </span>
//               </div>
//               <div className="flex justify-between items-center text-sm pt-2 border-t border-zinc-800/80 font-black">
//                 <span className="text-white">Prix Total :</span>
//                 <span className="text-cyan-400 text-base drop-shadow-[0_0_10px_rgba(34,211,238,0.1)]">
//                   {formatPrice(totalAmount)}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart, useCurrency } from "../context/CartContext";
import {
  ArrowLeft,
  CreditCard,
  Phone,
  CheckCircle2,
  Loader2,
  ShoppingBag,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalItems, clearCart } = useCart();
  const { currency, exchangeRate } = useCurrency();
  const navigate = useNavigate();

  // États pour le formulaire et la simulation
  const [paymentMethod, setPaymentMethod] = useState("momo_mtn"); // momo_mtn | momo_airtel | momo_orange | card
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [loadingStep, setLoadingStep] = useState("idle"); // idle | processing | waiting_push | success

  // Calculs des prix dynamiques
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shippingFee = subtotal > 0 ? 5 : 0; // Faux frais de livraison (ex: 5€)
  const totalAmount = subtotal + shippingFee;

  // Formater les prix proprement selon la devise active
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

  // Gestion de la simulation de paiement
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Étape 1 : Connexion à la passerelle (Faux chargement)
    setLoadingStep("processing");

    setTimeout(() => {
      if (paymentMethod.startsWith("momo_")) {
        // Étape 2 : Si c'est du Mobile Money, on simule l'attente du code PIN sur le téléphone
        setLoadingStep("waiting_push");

        setTimeout(() => {
          // Étape 3 : Succès total
          setLoadingStep("success");
          clearCart(); // On vide le panier comme un vrai backend
        }, 4000); // Laisse 4 secondes pour que le jury lise le message Push !
      } else {
        // Si c'est par carte, traitement direct
        setLoadingStep("success");
        clearCart();
      }
    }, 2000);
  };

  // Liste des méthodes de Mobile Money pour la présentation locale
  const momoMethods = [
    {
      id: "momo_mtn",
      name: "MTN MoMo",
      color: "border-amber-400 bg-amber-400/10 text-amber-400",
      logo: "🟡",
    },
    {
      id: "momo_airtel",
      name: "Airtel Money",
      color: "border-red-500 bg-red-500/10 text-red-500",
      logo: "🔴",
    },
    {
      id: "momo_orange",
      name: "Orange Money",
      color: "border-orange-500 bg-orange-500/10 text-orange-500",
      logo: "🟠",
    },
  ];

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 font-sans relative overflow-hidden pb-12">
      {/* ══════════════════════════════════
          OVERLAY DE SIMULATION (L'EFFET WAOUH)
      ══════════════════════════════════ */}
      <AnimatePresence>
        {loadingStep !== "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[200] flex flex-col items-center justify-center p-4 text-center"
          >
            <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl space-y-6">
              {/* Étape : Traitement initial */}
              {loadingStep === "processing" && (
                <motion.div
                  key="processing"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="py-6 flex flex-col items-center gap-4"
                >
                  <Loader2 className="w-14 h-14 text-cyan-400 animate-spin" />
                  <h3 className="text-xl font-black text-white">
                    Connexion sécurisée...
                  </h3>
                  <p className="text-zinc-400 text-sm">
                    Initialisation de la passerelle de paiement chiffrée SSL.
                  </p>
                </motion.div>
              )}

              {/* Étape : Attente de la validation Mobile Money */}
              {loadingStep === "waiting_push" && (
                <motion.div
                  key="waiting_push"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-4 flex flex-col items-center gap-4"
                >
                  <div className="relative">
                    <Smartphone className="w-16 h-16 text-cyan-400 animate-bounce" />
                    <span className="absolute -top-1 -right-1 bg-cyan-500 text-black text-[10px] font-black px-1.5 py-0.5 rounded-full animate-pulse">
                      PIN
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white">
                    Notification Push Envoyée !
                  </h3>
                  <p className="text-zinc-300 text-sm font-medium bg-zinc-950/60 p-3 rounded-xl border border-zinc-800">
                    Tapez votre code secret{" "}
                    <span className="text-cyan-400 font-bold">*128#</span> ou
                    valisez l'invite sur le téléphone lié au{" "}
                    <span className="text-white font-mono">{phoneNumber}</span>{" "}
                    pour approuver le débit de{" "}
                    <span className="text-emerald-400 font-bold">
                      {formatPrice(totalAmount)}
                    </span>
                    .
                  </p>
                  <p className="text-zinc-500 text-xs animate-pulse">
                    En attente du signal réseau de l'opérateur...
                  </p>
                </motion.div>
              )}

              {/* Étape : Paiement Réussi avec succès */}
              {loadingStep === "success" && (
                <motion.div
                  key="success"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring" }}
                  className="py-4 flex flex-col items-center gap-4"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]" />
                  <h3 className="text-2xl font-black text-white tracking-tight">
                    Paiement Accepté !
                  </h3>
                  <p className="text-zinc-400 text-sm">
                    Votre commande a été enregistrée avec succès. Un reçu
                    électronique vous a été envoyé.
                  </p>

                  <div className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-4 text-left font-mono text-xs text-zinc-400 space-y-1">
                    <p>
                      <span className="text-zinc-600">ID TRANSACTION :</span>{" "}
                      ALX-{Math.floor(Math.random() * 9000000 + 1000000)}
                    </p>
                    <p>
                      <span className="text-zinc-600">STATUT BBD :</span> 200 OK
                      (COMMANDE_VALIDÉE)
                    </p>
                    <p>
                      <span className="text-zinc-600">MONTANT PAYÉ :</span>{" "}
                      {formatPrice(totalAmount)}
                    </p>
                  </div>

                  <button
                    onClick={() => navigate("/products")}
                    className="w-full mt-2 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl text-sm transition shadow-lg shadow-cyan-500/10"
                  >
                    Retourner à la boutique
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════
          CONTENU PRINCIPAL DE LA PAGE
      ══════════════════════════════════ */}
      {/* Mini Top Bar */}
      <div className="border-b border-zinc-900 bg-zinc-900/20 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            to="/products"
            className="flex items-center gap-2 text-zinc-400 hover:text-white transition text-xs font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-4 h-4" /> Boutique
          </Link>
          <div className="flex items-center gap-1.5 text-zinc-500 text-xs font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> Passerelle de
            simulation sécurisée
          </div>
        </div>
      </div>

      {/* ✅ MODIFICATION : Passage en 'flex flex-col lg:grid' pour pouvoir ordonner les blocs librement sur smartphone */}
      <main className="max-w-6xl mx-auto px-4 mt-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* COLONNE GAUCHE : FORMULAIRES DE PAIEMENT (7/12) */}
        <div className="w-full lg:col-span-7 space-y-6">
          <div className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-5 sm:p-6 shadow-xl">
            <h2 className="text-lg font-black text-white flex items-center gap-2 tracking-tight">
              <span className="text-cyan-400">01.</span> Mode de Règlement
            </h2>
            <p className="text-zinc-400 text-xs mt-1 mb-6">
              Sélectionnez le canal de paiement local ou international pour
              votre démo.
            </p>

            {/* Onglets de types de paiement */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setPaymentMethod("momo_mtn")}
                className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
                  paymentMethod.startsWith("momo_")
                    ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
                }`}
              >
                <Smartphone className="w-5 h-5" />
                Mobile Money
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`py-3 px-4 rounded-xl border flex flex-col items-center gap-2 font-bold text-xs transition-all ${
                  paymentMethod === "card"
                    ? "border-cyan-500 bg-cyan-500/10 text-cyan-400"
                    : "border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700"
                }`}
              >
                <CreditCard className="w-5 h-5" />
                Carte Bancaire
              </button>
            </div>

            {/* Formulaire Dynamique */}
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              {/* SOUS-OPTION : SÉLECTION DES OPÉRATEURS MOMO */}
              <AnimatePresence mode="wait">
                {paymentMethod.startsWith("momo_") ? (
                  <motion.div
                    key="momo-form"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <label className="text-xs font-bold text-zinc-400 block mb-2 uppercase tracking-wide">
                      Choisir l'opérateur réseau :
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {momoMethods.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`p-3 rounded-xl border text-center font-bold text-xs flex flex-col items-center gap-1.5 transition-all ${
                            paymentMethod === m.id
                              ? m.color + " border-2 scale-102"
                              : "border-zinc-800 bg-zinc-900/30 text-zinc-500 hover:border-zinc-700"
                          }`}
                        >
                          <span className="text-lg">{m.logo}</span>
                          {m.name}
                        </button>
                      ))}
                    </div>

                    <div className="pt-2">
                      <label
                        htmlFor="phone"
                        className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
                      >
                        Numéro de téléphone lié au compte :
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                        <input
                          id="phone"
                          type="tel"
                          required
                          placeholder="Ex: 06 445 88 99"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-600"
                        />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* SOUS-OPTION : CARTE BANCAIRE */
                  <motion.div
                    key="card-form"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3 overflow-hidden"
                  >
                    <div>
                      <label
                        htmlFor="cardname"
                        className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
                      >
                        Nom sur la carte :
                      </label>
                      <input
                        id="cardname"
                        type="text"
                        required
                        placeholder="Emmanuel Banzouzi"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cardnum"
                        className="text-xs font-bold text-zinc-400 block mb-1.5 uppercase tracking-wide"
                      >
                        Numéro de Carte (VISA / MASTERCARD) :
                      </label>
                      <input
                        id="cardnum"
                        type="text"
                        required
                        maxLength={19}
                        placeholder="4000 1234 5678 9010"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm font-mono font-semibold text-white focus:outline-none focus:border-cyan-500 transition placeholder-zinc-700"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bouton de soumission principal */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={cart.length === 0}
                className={`w-full mt-6 py-3.5 rounded-xl font-black text-sm transition-all shadow-xl ${
                  cart.length > 0
                    ? "bg-cyan-500 text-black hover:bg-cyan-400 shadow-cyan-500/5"
                    : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                }`}
              >
                {cart.length > 0
                  ? `Payer ${formatPrice(totalAmount)}`
                  : "Votre panier est vide"}
              </motion.button>
            </form>
          </div>
        </div>

        {/* COLONNE DROITE : RÉCAPITULATIF DE LA COMMANDE (5/12) */}
        {/* ✅ FIX RESPONSIVE : Ajout de 'order-first lg:order-none w-full' pour passer tout en haut sur mobile */}
        <div className="w-full lg:col-span-5 space-y-4 order-first lg:order-none">
          <div className="bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-5 shadow-xl">
            <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-wider mb-4">
              <ShoppingBag className="w-4 h-4 text-cyan-400" /> Votre Panier (
              {totalItems})
            </h3>

            {/* Liste scrollable des articles sélectionnés */}
            <div className="max-h-[240px] overflow-y-auto divide-y divide-zinc-800/60 pr-1 space-y-3 mb-4">
              {cart.length === 0 ? (
                <p className="text-zinc-500 text-xs py-4 text-center">
                  Aucun article sélectionné.
                </p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 pt-3 first:pt-0"
                  >
                    <div className="w-12 h-14 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 border border-zinc-700/40">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-800" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 mt-0.5">
                        Quantité : {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-black text-zinc-300 flex-shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Facture détaillée */}
            <div className="border-t border-zinc-800 pt-3 space-y-2 text-xs font-medium">
              <div className="flex justify-between text-zinc-400">
                <span>Sous-total articles :</span>
                <span className="text-zinc-200">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Frais de livraison fixe :</span>
                <span className="text-zinc-200">
                  {formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm pt-2 border-t border-zinc-800/80 font-black">
                <span className="text-white">Prix Total :</span>
                <span className="text-cyan-400 text-base drop-shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                  {formatPrice(totalAmount)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
