// import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import {
//   User,
//   Store,
//   ShieldCheck,
//   ArrowRight,
//   Mail,
//   Lock,
//   CheckCircle,
// } from "lucide-react";
// import { useCart } from "../context/CartContext";

// export default function Auth() {
//   const navigate = useNavigate();
//   const [isSignUp, setIsSignUp] = useState(true); // Basculer entre Connexion et Inscription
//   const [role, setRole] = useState("buyer"); // buyer ou seller
//   const [agreedToTerms, setAgreedToTerms] = useState(false);
//   const [step, setStep] = useState(1); // Étape 1: Formulaire/Choix, Étape 2: Contrat (si vendeur)

//   //   const handleNextStepOrSubmit = (e) => {
//   //     e.preventDefault();
//   //     if (isSignUp && role === "seller" && step === 1) {
//   //       // Si c'est un vendeur qui s'inscrit, on l'amène d'abord à l'écran des conditions contractuelles
//   //       setStep(2);
//   //     } else {
//   //       // Simulation de connexion/inscription réussie
//   //       if (role === "seller") {
//   //         // Si c'est un vendeur, on l'envoie sur son centre de contrôle (Dashboard)
//   //         navigate("/admin");
//   //       } else {
//   //         // Si c'est un acheteur, on le renvoie vers le catalogue de produits
//   //         navigate("/products");
//   //       }
//   //     }
//   //   };

//   const handleNextStepOrSubmit = (e) => {
//     e.preventDefault();
//     if (isSignUp && role === "seller" && step === 1) {
//       setStep(2);
//     } else {
//       // ON CONNECTE L'UTILISATEUR GLOBALEMENT
//       login({ name: name || "Utilisateur", role: role });

//       if (role === "seller") {
//         navigate("/admin");
//       } else {
//         navigate("/products");
//       }
//     }
//   };

//   const { login } = useCart(); // <-- Récupère la fonction ici

//   const [name, setName] = useState("");
//   const [role, setRole] = useState("buyer"); // "buyer" ou "seller"

//   // 1. On crée le faux profil utilisateur avec les données du formulaire
//   const newUserData = {
//     name: name || "Artisan Local",
//     role: role, // Sera égal à "seller" si la case/bouton vendeur est activé
//   };

//   // 2. CRUCIAL : On connecte l'utilisateur GLOBALEMENT dans l'application
//   login(newUserData);

//   // 3. REDIRECTION INTELLIGENTE :
//   // Si c'est un vendeur, on l'envoie direct sur sa console. Sinon, sur l'accueil.
//   if (role === "seller") {
//     navigate("/admin");
//   } else {
//     navigate("/");
//   }

//   return (
//     <div className="bg-zinc-950 min-h-screen text-zinc-100 flex items-center justify-center p-4 font-sans">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
//       >
//         <AnimatePresence mode="wait">
//           {step === 1 ? (
//             <motion.div
//               key="step1"
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: 20 }}
//               className="space-y-6"
//             >
//               {/* Titre */}
//               <div className="text-center">
//                 <h1 className="text-2xl font-black text-white tracking-tight">
//                   {isSignUp ? "Créer un compte" : "Bienvenue à nouveau"}
//                 </h1>
//                 <p className="text-zinc-400 text-xs mt-1">
//                   {isSignUp
//                     ? "Rejoignez Afrilink Market dès aujourd'hui"
//                     : "Connectez-vous à votre espace personnel"}
//                 </p>
//               </div>

//               {/* Sélecteur de Rôle (Uniquement à l'inscription) */}
//               {isSignUp && (
//                 <div className="grid grid-cols-2 gap-3">
//                   <button
//                     type="button"
//                     onClick={() => setRole("buyer")}
//                     className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-2 ${
//                       role === "buyer"
//                         ? "border-cyan-500 bg-cyan-500/5 text-cyan-400"
//                         : "border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700"
//                     }`}
//                   >
//                     <User className="w-5 h-5" />
//                     <div className="text-xs font-bold">Compte Acheteur</div>
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() => setRole("seller")}
//                     className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-2 ${
//                       role === "seller"
//                         ? "border-cyan-500 bg-cyan-500/5 text-cyan-400"
//                         : "border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700"
//                     }`}
//                   >
//                     <Store className="w-5 h-5" />
//                     <div className="text-xs font-bold">Compte Vendeur</div>
//                   </button>
//                 </div>
//               )}

//               {/* Formulaire standard */}
//               <form
//                 onSubmit={handleNextStepOrSubmit}
//                 className="space-y-4 text-xs"
//               >
//                 {isSignUp && (
//                   <div className="space-y-1.5">
//                     <label className="text-zinc-400 font-semibold">
//                       Nom complet ou raison sociale
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       placeholder="Ex: Boutique Michel"
//                       value={name}
//                       onChange={(e) => setName(e.target.value)}
//                       className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
//                     />
//                   </div>
//                 )}

//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Adresse Email
//                   </label>
//                   <div className="relative">
//                     <Mail className="w-4 h-4 text-zinc-600 absolute left-3 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="email"
//                       required
//                       placeholder="nom@exemple.com"
//                       className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-1.5">
//                   <label className="text-zinc-400 font-semibold">
//                     Mot de passe
//                   </label>
//                   <div className="relative">
//                     <Lock className="w-4 h-4 text-zinc-600 absolute left-3 top-1/2 -translate-y-1/2" />
//                     <input
//                       type="password"
//                       required
//                       placeholder="••••••••"
//                       className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
//                     />
//                   </div>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg text-xs mt-2"
//                 >
//                   {isSignUp && role === "seller"
//                     ? "Continuer l'inscription"
//                     : isSignUp
//                       ? "S'inscrire"
//                       : "Se connecter"}
//                   <ArrowRight className="w-4 h-4" />
//                 </button>
//               </form>

//               {/* Basculer entre Sign In et Sign Up */}
//               <p className="text-center text-zinc-500 text-[11px] font-medium pt-2">
//                 {isSignUp
//                   ? "Vous avez déjà un compte ?"
//                   : "Nouveau sur Afrilink ?"}
//                 <button
//                   onClick={() => {
//                     setIsSignUp(!isSignUp);
//                     setStep(1);
//                   }}
//                   className="text-cyan-400 ml-1 hover:underline font-bold"
//                 >
//                   {isSignUp ? "Se connecter" : "Créer un compte"}
//                 </button>
//               </p>
//             </motion.div>
//           ) : (
//             /* ÉTAPE 2 : LE CONTRAT DES 15% DE COMMISSION POUR LE VENDEUR */
//             <motion.div
//               key="step2"
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               className="space-y-5 text-xs"
//             >
//               <div className="flex items-center gap-2 text-cyan-400 pb-2 border-b border-zinc-800">
//                 <ShieldCheck className="w-5 h-5" />
//                 <h2 className="text-sm font-black uppercase tracking-wider text-white">
//                   Conditions de Vente (Gouvernance)
//                 </h2>
//               </div>

//               <p className="text-zinc-400 leading-relaxed text-[11px]">
//                 Pour assurer la maintenance technique de la plateforme, la
//                 gestion logistique des flux, et la publicité de vos articles,
//                 Afrilink applique le modèle économique suivant :
//               </p>

//               <div className="bg-zinc-950/80 rounded-2xl p-4 border border-zinc-800 space-y-3">
//                 <div className="flex items-start gap-2">
//                   <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
//                   <p className="text-zinc-300 font-medium">
//                     <span className="text-white font-black text-sm">
//                       15% de commission
//                     </span>{" "}
//                     prélevés uniquement sur vos ventes finalisées. Aucun frais
//                     d'abonnement fixe.
//                   </p>
//                 </div>
//                 <div className="flex items-start gap-2">
//                   <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
//                   <p className="text-zinc-300 font-medium">
//                     Accès complet à votre{" "}
//                     <span className="text-white font-bold">
//                       Centre de contrôle (Dashboard)
//                     </span>{" "}
//                     pour suivre vos indicateurs (GMV, CAC, Taux de livraison à
//                     temps).
//                   </p>
//                 </div>
//                 <div className="flex items-start gap-2">
//                   <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
//                   <p className="text-zinc-300 font-medium">
//                     Paiements automatisés et sécurisés après validation de la
//                     livraison par l'acheteur.
//                   </p>
//                 </div>
//               </div>

//               <label className="flex items-start gap-2.5 bg-zinc-950/30 p-3 rounded-xl border border-zinc-800/60 cursor-pointer select-none">
//                 <input
//                   type="checkbox"
//                   checked={agreedToTerms}
//                   onChange={(e) => setAgreedToTerms(e.target.checked)}
//                   className="mt-0.5 accent-cyan-500 rounded"
//                 />
//                 <span className="text-zinc-400 font-medium text-[11px] leading-tight">
//                   J'accepte les conditions contractuelles d'Afrilink Market et
//                   le prélèvement de 15% de frais de service sur mes ventes.
//                 </span>
//               </label>

//               <div className="grid grid-cols-2 gap-3 pt-2">
//                 <button
//                   type="button"
//                   onClick={() => setStep(1)}
//                   className="py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 font-bold text-center"
//                 >
//                   Retour
//                 </button>
//                 <button
//                   type="button"
//                   disabled={!agreedToTerms}
//                   onClick={() => navigate("/admin")}
//                   className={`py-2.5 rounded-xl font-black text-center transition flex items-center justify-center gap-1 ${
//                     agreedToTerms
//                       ? "bg-cyan-500 hover:bg-cyan-400 text-black shadow-lg"
//                       : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
//                   }`}
//                 >
//                   Valider &amp; Ouvrir mon Centre
//                 </button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </motion.div>
//     </div>
//   );
// }





import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  User,
  Store,
  ShieldCheck,
  ArrowRight,
  Mail,
  Lock,
  CheckCircle,
} from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login } = useCart();

  // États pour le flux d'authentification
  const [isSignUp, setIsSignUp] = useState(true); // Basculer entre Connexion et Inscription
  const [role, setRole] = useState("buyer"); // buyer ou seller
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [step, setStep] = useState(1); // Étape 1: Formulaire/Choix, Étape 2: Contrat (si vendeur)

  // États pour les champs du formulaire
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Gestion de la soumission de l'Étape 1 (Formulaire initial)
  const handleNextStepOrSubmit = (e) => {
    e.preventDefault();
    
    if (isSignUp && role === "seller" && step === 1) {
      // Si c'est un vendeur qui s'inscrit, on l'amène à l'écran du contrat (Étape 2)
      setStep(2);
    } else {
      // Pour la connexion (vendeur/acheteur) ou l'inscription d'un acheteur direct
      const userData = {
        name: name || "Artisan Local",
        email: email,
        role: role,
      };

      // Connexion globale immédiate
      login(userData);

      // Redirection selon le profil
      if (role === "seller") {
        navigate("/admin");
      } else {
        navigate("/products");
      }
    }
  };

  // Gestion de la validation finale du contrat de l'Étape 2 (Vendeur uniquement)
  const handleContractSubmit = () => {
    if (!agreedToTerms) return;

    const userData = {
      name: name || "Artisan Local",
      email: email,
      role: "seller",
    };

    // Connexion globale immédiate
    login(userData);

    // Redirection vers l'espace d'administration
    navigate("/admin");
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 flex items-center justify-center p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              {/* Titre */}
              <div className="text-center">
                <h1 className="text-2xl font-black text-white tracking-tight">
                  {isSignUp ? "Créer un compte" : "Bienvenue à nouveau"}
                </h1>
                <p className="text-zinc-400 text-xs mt-1">
                  {isSignUp
                    ? "Rejoignez Afrilink Market dès aujourd'hui"
                    : "Connectez-vous à votre espace personnel"}
                </p>
              </div>

              {/* Sélecteur de Rôle (Uniquement à l'inscription) */}
              {isSignUp && (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRole("buyer")}
                    className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-2 ${
                      role === "buyer"
                        ? "border-cyan-500 bg-cyan-500/5 text-cyan-400"
                        : "border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    <User className="w-5 h-5" />
                    <div className="text-xs font-bold">Compte Acheteur</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("seller")}
                    className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center gap-2 ${
                      role === "seller"
                        ? "border-cyan-500 bg-cyan-500/5 text-cyan-400"
                        : "border-zinc-800 bg-zinc-950/40 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    <Store className="w-5 h-5" />
                    <div className="text-xs font-bold">Compte Vendeur</div>
                  </button>
                </div>
              )}

              {/* Formulaire standard */}
              <form
                onSubmit={handleNextStepOrSubmit}
                className="space-y-4 text-xs"
              >
                {isSignUp && (
                  <div className="space-y-1.5">
                    <label className="text-zinc-400 font-semibold">
                      Nom complet ou raison sociale
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Boutique Michel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">
                    Adresse Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-600 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="nom@exemple.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-zinc-400 font-semibold">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-600 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl pl-9 pr-3 py-2.5 text-zinc-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-black rounded-xl transition flex items-center justify-center gap-1.5 shadow-lg text-xs mt-2"
                >
                  {isSignUp && role === "seller"
                    ? "Continuer l'inscription"
                    : isSignUp
                      ? "S'inscrire"
                      : "Se connecter"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Basculer entre Connexion et Inscription */}
              <p className="text-center text-zinc-500 text-[11px] font-medium pt-2">
                {isSignUp
                  ? "Vous avez déjà un compte ?"
                  : "Nouveau sur Afrilink ?"}
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setStep(1);
                  }}
                  className="text-cyan-400 ml-1 hover:underline font-bold"
                >
                  {isSignUp ? "Se connecter" : "Créer un compte"}
                </button>
              </p>
            </motion.div>
          ) : (
            /* ÉTAPE 2 : LE CONTRAT DES 15% DE COMMISSION POUR LE VENDEUR */
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 text-xs"
            >
              <div className="flex items-center gap-2 text-cyan-400 pb-2 border-b border-zinc-800">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="text-sm font-black uppercase tracking-wider text-white">
                  Conditions de Vente (Gouvernance)
                </h2>
              </div>

              <p className="text-zinc-400 leading-relaxed text-[11px]">
                Pour assurer la maintenance technique de la plateforme, la
                gestion logistique des flux, et la publicité de vos articles,
                Afrilink applique le modèle économique suivant :
              </p>

              <div className="bg-zinc-950/80 rounded-2xl p-4 border border-zinc-800 space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="text-zinc-300 font-medium">
                    <span className="text-white font-black text-sm">
                      15% de commission
                    </span>{" "}
                    prélevés uniquement sur vos ventes finalisées. Aucun frais
                    d'abonnement fixe.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="text-zinc-300 font-medium">
                    Accès complet à votre{" "}
                    <span className="text-white font-bold">
                      Centre de contrôle (Dashboard)
                    </span>{" "}
                    pour suivre vos indicateurs (GMV, CAC, Taux de livraison à
                    temps).
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <p className="text-zinc-300 font-medium">
                    Paiements automatisés et sécurisés après validation de la
                    livraison par l'acheteur.
                  </p>
                </div>
              </div>

              <label className="flex items-start gap-2.5 bg-zinc-950/30 p-3 rounded-xl border border-zinc-800/60 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 accent-cyan-500 rounded"
                />
                <span className="text-zinc-400 font-medium text-[11px] leading-tight">
                  J'accepte les conditions contractuelles d'Afrilink Market et
                  le prélèvement de 15% de frais de service sur mes ventes.
                </span>
              </label>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-2.5 bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 font-bold text-center"
                >
                  Retour
                </button>
                <button
                  type="button"
                  disabled={!agreedToTerms}
                  onClick={handleContractSubmit}
                  className={`py-2.5 rounded-xl font-black text-center transition flex items-center justify-center gap-1 ${
                    agreedToTerms
                      ? "bg-cyan-500 hover:bg-cyan-400 text-black shadow-lg"
                      : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  Valider &amp; Ouvrir mon Centre
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}