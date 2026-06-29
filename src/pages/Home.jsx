import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Leaf,
  Truck,
  ShieldCheck,
  Award,
} from "lucide-react";

// Imports des images pour le diaporama du Hero
import bgArtisanat1 from "../assets/artisanat1.jfif";
import bgCosmetique1 from "../assets/cosmetic6.jfif";
import bgArtisanat2 from "../assets/artisanant4.jfif";
import bgCosmetique2 from "../assets/cosmetic7.jfif";

/* ─────────────────────────────────────────────
   HOOK : révèle un élément quand il entre dans le viewport
───────────────────────────────────────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  return { ref, isInView };
}

/* ─────────────────────────────────────────────
   VARIANTS RÉUTILISABLES
───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

const fadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};

const fadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

/* ─────────────────────────────────────────────
   COMPOSANT : Compteur animé
───────────────────────────────────────────── */
function AnimatedCounter({ to, duration = 2000, suffix = "" }) {
  const [count, setCount] = React.useState(0);
  const { ref, isInView } = useReveal(0.3);
  const hasStarted = useRef(false);

  React.useEffect(() => {
    if (!isInView || hasStarted.current) return;
    hasStarted.current = true;

    let startTime = null;
    const target = parseFloat(to);

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const rate = Math.min(progress / duration, 1);
      setCount(Math.floor(rate * target));
      if (rate < 1) requestAnimationFrame(animate);
      else setCount(target);
    };

    requestAnimationFrame(animate);
  }, [isInView, to, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────────
   COMPOSANT PRINCIPAL
───────────────────────────────────────────── */
function Home() {
  const backgroundImages = [
    bgArtisanat1,
    bgCosmetique1,
    bgArtisanat2,
    bgCosmetique2,
  ];
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  // Typewriter
  const words = [
    "l'Artisanat Congolais",
    "la Cosmétique Bio",
    "le Savoir-Faire Local",
  ];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // Parallax hero
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 500], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useSpring(useTransform(scrollY, [0, 500], [1, 1.08]), {
    stiffness: 60,
    damping: 20,
  });

  // Refs section reveals
  const filieresReveal = useReveal();
  const produitsReveal = useReveal();
  const statsReveal = useReveal();
  const reassuranceReveal = useReveal();

  /* === BACKGROUND SLIDER === */
  useEffect(() => {
    const bgTimer = setInterval(() => {
      setCurrentBgIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(bgTimer);
  }, [backgroundImages.length]);

  /* === TYPEWRITER === */
  useEffect(() => {
    let timer;
    const handleTyping = () => {
      const fullWord = words[currentWordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);
        if (currentText === fullWord) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };
    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex]);

  const featuredProducts = [
    {
      id: 1,
      name: "Huile de Karité Pure",
      price: "24.99",
      category: "Cosmétique",
      img: bgCosmetique1,
      badge: "Top Vente",
    },
    {
      id: 2,
      name: "Poterie Terracotta Fine",
      price: "85.00",
      category: "Artisanat",
      img: bgArtisanat1,
      badge: "Unique",
    },
    {
      id: 3,
      name: "Sérum Éclat Naturel",
      price: "39.99",
      category: "Cosmétique",
      img: bgCosmetique2,
      badge: "Nouveau",
    },
  ];

  return (
    <div className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 transition-colors duration-300 min-h-screen overflow-x-hidden">
      {/* ═══════════════════════════════════════════
          SECTION 1 : HERO AVEC DIAPORAMA + PARALLAX
      ═══════════════════════════════════════════ */}
      <div
        ref={heroRef}
        className="relative min-h-[calc(100vh-68px)] flex items-center justify-center overflow-hidden px-4 md:px-8"
      >
        {/* Background parallax */}
        <motion.div
          className="absolute inset-0 z-0 select-none pointer-events-none"
          style={{ y: heroParallax, scale: heroScale }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBgIndex}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.6, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${backgroundImages[currentBgIndex]})`,
              }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-white/20 dark:bg-zinc-950/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[--color-primary]/10 via-transparent to-[--color-secondary]/10" />
        </motion.div>

        {/* Indicateurs de slide animés */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {backgroundImages.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setCurrentBgIndex(i)}
              animate={{
                width: i === currentBgIndex ? 28 : 8,
                opacity: i === currentBgIndex ? 1 : 0.4,
              }}
              transition={{ duration: 0.35 }}
              className="h-2 rounded-full bg-white"
            />
          ))}
        </div>

        {/* Contenu Hero avec apparitions décalées */}
        <motion.div
          className="max-w-5xl mx-auto text-center relative z-10"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6"
          >
            {/* Badge */}
            <motion.div
              variants={fadeUp}
              custom={0}
              className="inline-flex items-center gap-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border border-slate-200 dark:border-zinc-800 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold shadow-md text-slate-800 dark:text-zinc-200"
            >
              <Sparkles className="w-4 h-4 text-[--color-secondary] animate-pulse" />
              <span>Marketplace Internationale B2C & B2B2C</span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl"
            >
              Propulsez <br className="md:hidden" />
              <span className="text-[--color-secondary] px-1">
                {currentText}
              </span>
              <span className="border-r-4 border-slate-900 dark:border-white ml-1 animate-ping" />
              <br /> sur le Marché Mondial
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lg md:text-2xl italic font-medium text-slate-700 dark:text-zinc-300 max-w-2xl mt-1"
            >
              « Connecter l'artisanat congolais au monde »
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              custom={3}
              className="text-sm md:text-base text-slate-600 dark:text-zinc-400 max-w-xl leading-relaxed"
            >
              Découvrez une sélection exclusive de cosmétiques naturels et
              d'œuvres d'art authentiques "Made in Congo", livrés directement
              chez vous en Europe et aux USA par fret express.
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              custom={4}
              className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full sm:w-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/products"
                  className="btn btn-lg border-none bg-[--color-primary] hover:bg-[--color-primary]/90 text-white shadow-lg shadow-[--color-primary]/30 gap-2 w-full sm:w-auto px-8 transition-colors duration-300"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Explorer la Boutique
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.4,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats hero */}
            <motion.div
              variants={fadeUp}
              custom={5}
              className="stats shadow-xl mt-8 bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md border border-slate-200 dark:border-zinc-800/60 grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 divide-slate-200 dark:divide-zinc-800 w-full md:w-auto rounded-2xl"
            >
              {[
                {
                  title: "Coopératives",
                  value: "100%",
                  desc: "Partenaires Locaux",
                },
                {
                  title: "Livraison",
                  value: "Express",
                  desc: "Europe & USA via DHL",
                  gold: true,
                },
                {
                  title: "Paiement",
                  value: "Sécurisé",
                  desc: "Stripe & Mobile Money",
                },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  className="stat px-8 py-4 bg-transparent text-center"
                  whileHover={{
                    backgroundColor: "rgba(255,255,255,0.05)",
                    scale: 1.03,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="stat-title text-xs uppercase tracking-wider font-bold text-slate-500 dark:text-zinc-400">
                    {stat.title}
                  </div>
                  <div
                    className={`stat-value text-2xl md:text-3xl font-black ${stat.gold ? "text-[--color-secondary]" : "text-slate-900 dark:text-white"}`}
                  >
                    {stat.value}
                  </div>
                  <div className="stat-desc font-medium text-slate-500 dark:text-zinc-400">
                    {stat.desc}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════
          SECTION 2 : LES FILIÈRES PHARES
      ═══════════════════════════════════════════ */}
      <div ref={filieresReveal.ref} className="py-20 px-4 max-w-7xl mx-auto">
        {/* Titre section */}
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          initial="hidden"
          animate={filieresReveal.isInView ? "visible" : "hidden"}
        >
          <motion.h2
            variants={fadeUp}
            custom={0}
            className="text-3xl font-black md:text-4xl tracking-tight"
          >
            Nos Deux Filières d'Excellence
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={1}
            className="text-slate-500 dark:text-zinc-400 mt-2 max-w-xl mx-auto text-sm md:text-base"
          >
            Sélectionnées rigoureusement pour leur conformité aux standards
            internationaux d'exportation.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Carte Filière 1 */}
          <motion.div
            variants={fadeLeft}
            custom={0}
            initial="hidden"
            animate={filieresReveal.isInView ? "visible" : "hidden"}
            className="relative group rounded-3xl overflow-hidden shadow-xl h-96 bg-zinc-900 text-white cursor-pointer"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 25px 50px -10px rgba(0,0,0,0.4)",
            }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60"
              style={{ backgroundImage: `url(${bgArtisanat2})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent" />
            <motion.div
              className="absolute bottom-0 left-0 p-8 flex flex-col items-start gap-3"
              initial={{ y: 10, opacity: 0.8 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="bg-[--color-primary] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Filière Art
              </span>
              <h3 className="text-2xl font-black">
                Artisanat d'Art & Mobilier
              </h3>
              <p className="text-zinc-300 text-sm max-w-sm">
                Créations uniques en bois précieux, vannerie traditionnelle et
                poteries travaillées à la main.
              </p>
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <Link
                  to="/products"
                  className="btn btn-sm border-none bg-white text-zinc-900 hover:bg-zinc-200 gap-2 font-bold mt-2"
                >
                  Voir l'Artisanat <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Carte Filière 2 */}
          <motion.div
            variants={fadeRight}
            custom={0}
            initial="hidden"
            animate={filieresReveal.isInView ? "visible" : "hidden"}
            className="relative group rounded-3xl overflow-hidden shadow-xl h-96 bg-zinc-900 text-white cursor-pointer"
            whileHover={{
              scale: 1.02,
              boxShadow: "0 25px 50px -10px rgba(0,0,0,0.4)",
            }}
            transition={{ duration: 0.35 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-60"
              style={{ backgroundImage: `url(${bgCosmetique2})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent" />
            <motion.div
              className="absolute bottom-0 left-0 p-8 flex flex-col items-start gap-3"
              initial={{ y: 10, opacity: 0.8 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <span className="bg-emerald-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Filière Naturel
              </span>
              <h3 className="text-2xl font-black">
                Cosmétiques Naturels & Bio
              </h3>
              <p className="text-zinc-300 text-sm max-w-sm">
                Soins d'exception formulés à base de ressources locales
                certifiées comme le beurre de karité sauvage.
              </p>
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <Link
                  to="/products"
                  className="btn btn-sm border-none bg-white text-zinc-900 hover:bg-zinc-200 gap-2 font-bold mt-2"
                >
                  Découvrir la Cosmétique <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          SECTION 3 : PRODUITS VEDETTES
      ═══════════════════════════════════════════ */}
      <div
        ref={produitsReveal.ref}
        className="bg-slate-100 dark:bg-zinc-900/40 py-20 px-4"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={produitsReveal.isInView ? "visible" : "hidden"}
            className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4"
          >
            <div>
              <motion.h2
                variants={fadeUp}
                custom={0}
                className="text-3xl font-black tracking-tight"
              >
                Exemples de Produits Vedettes
              </motion.h2>
              <motion.p
                variants={fadeUp}
                custom={1}
                className="text-slate-500 dark:text-zinc-400 mt-1 text-sm md:text-base"
              >
                Un aperçu des trésors disponibles dans notre catalogue
                international.
              </motion.p>
            </div>
            <motion.div
              variants={fadeUp}
              custom={2}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                to="/products"
                className="btn btn-outline border-slate-300 dark:border-zinc-700 hover:bg-base-200 text-sm gap-2"
              >
                Visiter toute la Boutique <ShoppingBag className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                variants={scaleIn}
                custom={i}
                initial="hidden"
                animate={produitsReveal.isInView ? "visible" : "hidden"}
                whileHover={{
                  y: -10,
                  boxShadow: "0 30px 60px -15px rgba(0,0,0,0.2)",
                  transition: { duration: 0.3 },
                }}
                className="card bg-white dark:bg-zinc-900 shadow-lg border border-slate-200/60 dark:border-zinc-800 rounded-2xl overflow-hidden"
              >
                <figure className="relative h-64 bg-zinc-100 overflow-hidden">
                  <motion.img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.span
                    className="absolute top-4 left-4 bg-[--color-secondary] text-slate-900 text-xs font-black px-3 py-1 rounded-full shadow-md"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={
                      produitsReveal.isInView ? { scale: 1, opacity: 1 } : {}
                    }
                    transition={{
                      delay: 0.3 + i * 0.12,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    {product.badge}
                  </motion.span>
                </figure>
                <div className="card-body p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-wider font-bold text-[--color-primary]">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-black mt-1 text-slate-800 dark:text-zinc-100">
                      {product.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-zinc-800">
                    <motion.span
                      className="text-xl font-black text-slate-900 dark:text-white"
                      whileHover={{ scale: 1.1 }}
                    >
                      {product.price} €
                    </motion.span>
                    <motion.div
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Link
                        to="/products"
                        className="btn btn-sm btn-primary text-white border-none rounded-xl font-bold"
                      >
                        Détails
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════
          STATS BLOC
      ═══════════════════════════════════════════ */}
      {/* <div ref={statsReveal.ref} className="flex justify-center w-full">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={statsReveal.isInView ? "visible" : "hidden"}
          className="stats shadow-2xl mt-12 bg-white/75 dark:bg-zinc-900/60 backdrop-blur-md border border-slate-200/80 dark:border-zinc-800/80 grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 divide-slate-200 dark:divide-zinc-800 rounded-3xl transition-all duration-300"
        >
          {[
            {
              title: "Coopératives",
              value: <><AnimatedCounter to={100} suffix="%" /></>,
              desc: "Partenaires Locaux (GIAC)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-[--color-primary]",
            },
            {
              title: "Producteurs Connectés",
              value: <>+<AnimatedCounter to={250} duration={2500} /></>,
              desc: "Créateurs & GIE au Congo",
              color: "text-[--color-secondary]",
              hoverColor: "group-hover:text-[--color-secondary]",
            },
            {
              title: "Objectif Export Année 1",
              value: <><AnimatedCounter to={15} suffix=" Ext." /></>,
              desc: "Pays Cibles (Europe/USA)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-emerald-500",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat px-10 py-6 bg-transparent text-center group flex flex-col items-center justify-center"
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate={statsReveal.isInView ? "visible" : "hidden"}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.25 }}
            >
              <div className={`stat-title text-xs uppercase tracking-widest font-bold text-slate-500 dark:text-zinc-400 ${stat.hoverColor} transition-colors`}>
                {stat.title}
              </div>
              <div className={`stat-value ${stat.color} text-3xl md:text-4xl font-black tracking-tight mt-1`}>
                {stat.value}
              </div>
              <div className="stat-desc font-semibold text-slate-500 dark:text-zinc-400 mt-1">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div> */}
      {/* <div ref={statsReveal.ref} className="flex justify-center w-full px-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={statsReveal.isInView ? "visible" : "hidden"}
          className="stats shadow-2xl mt-12 bg-white/75 dark:bg-zinc-900/60 backdrop-blur-md border border-slate-200/80 dark:border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-zinc-800 rounded-3xl transition-all duration-300 w-full max-w-4xl"
        >
          {[
            {
              title: "Coopératives",
              value: (
                <>
                  <AnimatedCounter to={100} suffix="%" />
                </>
              ),
              desc: "Partenaires Locaux (GIAC)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-[--color-primary]",
            },
            {
              title: "Producteurs Connectés",
              value: (
                <>
                  +<AnimatedCounter to={250} duration={2500} />
                </>
              ),
              desc: "Créateurs & GIE au Congo",
              color: "text-[--color-secondary]",
              hoverColor: "group-hover:text-[--color-secondary]",
            },
            {
              title: "Objectif Export Année 1",
              value: (
                <>
                  <AnimatedCounter to={15} suffix=" Ext." />
                </>
              ),
              desc: "Pays Cibles (Europe/USA)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-emerald-500",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat px-6 sm:px-8 py-6 bg-transparent text-center group flex flex-col items-center justify-center"
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate={statsReveal.isInView ? "visible" : "hidden"}
              whileHover={{ scale: 1.06 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className={`stat-title text-xs uppercase tracking-widest font-bold text-slate-500 dark:text-zinc-400 ${stat.hoverColor} transition-colors`}
              >
                {stat.title}
              </div>
              <div
                className={`stat-value ${stat.color} text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mt-1`}
              >
                {stat.value}
              </div>
              <div className="stat-desc font-semibold text-slate-500 dark:text-zinc-400 mt-1 text-xs sm:text-sm">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div> */}
      <div ref={statsReveal.ref} className="flex justify-center w-full px-4">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={statsReveal.isInView ? "visible" : undefined}
          // ✅ FIX : Remplacement de 'stats' par 'flex flex-col sm:grid' pour supprimer les bugs de dimensions DaisyUI sur mobile
          className="shadow-2xl mt-12 bg-white/75 dark:bg-zinc-900/60 backdrop-blur-md border border-slate-200/80 dark:border-zinc-800/80 flex flex-col sm:grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-zinc-800 rounded-3xl transition-all duration-300 w-full max-w-4xl overflow-hidden"
        >
          {[
            {
              title: "Coopératives",
              value: (
                <>
                  <AnimatedCounter to={100} suffix="%" />
                </>
              ),
              desc: "Partenaires Locaux (GIAC)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-[--color-primary]",
            },
            {
              title: "Producteurs Connectés",
              value: (
                <>
                  +<AnimatedCounter to={250} duration={2500} />
                </>
              ),
              desc: "Créateurs & GIE au Congo",
              color: "text-[--color-secondary]",
              hoverColor: "group-hover:text-[--color-secondary]",
            },
            {
              title: "Objectif Export Année 1",
              value: (
                <>
                  <AnimatedCounter to={15} suffix=" Ext." />
                </>
              ),
              desc: "Pays Cibles (Europe/USA)",
              color: "text-slate-900 dark:text-white",
              hoverColor: "group-hover:text-emerald-500",
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              // ✅ FIX : Remplacement de la classe brute 'stat' par un flexbox standard pour un comportement uniforme
              className="px-6 sm:px-8 py-6 sm:py-8 bg-transparent text-center group flex flex-col items-center justify-center w-full min-h-[130px] sm:min-h-0"
              custom={i}
              variants={scaleIn}
              initial="hidden"
              animate={statsReveal.isInView ? "visible" : undefined}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.25 }}
            >
              <div
                className={`text-xs uppercase tracking-widest font-bold text-slate-500 dark:text-zinc-400 ${stat.hoverColor} transition-colors`}
              >
                {stat.title}
              </div>

              <div
                className={`${stat.color} text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mt-1`}
              >
                {stat.value}
              </div>

              <div className="font-semibold text-slate-500 dark:text-zinc-400 mt-1 text-xs sm:text-sm">
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ═══════════════════════════════════════════
          SECTION 4 : RÉASSURANCE LOGISTIQUE
      ═══════════════════════════════════════════ */}
      <div ref={reassuranceReveal.ref} className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            {
              icon: Truck,
              title: "Fret Aérien Express via DHL",
              desc: "Expédition sécurisée sous 5 à 7 jours vers l'Europe et l'Amérique du Nord, conforme à notre modèle logistique des années 1 et 2.",
              bg: "bg-[--color-primary]/10",
              iconColor: "text-[--color-primary]",
            },
            {
              icon: Award,
              title: "Partenariat Institutionnel GIAC",
              desc: "Sourcing direct auprès du Groupement Interprofessionnel pour l'Artisanat Congolais pour garantir l'authenticité et le commerce équitable.",
              bg: "bg-emerald-100 dark:bg-emerald-950/40",
              iconColor: "text-emerald-600 dark:text-emerald-400",
            },
            {
              icon: ShieldCheck,
              title: "Paiements Sécurisés & KYC",
              desc: "Transactions fluides et sécurisées via Stripe, PayPal et Mobile Money locaux avec vérification automatisée de l'identité des marchands.",
              bg: "bg-[--color-secondary]/10",
              iconColor: "text-[--color-secondary]",
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                animate={reassuranceReveal.isInView ? "visible" : "hidden"}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px -10px rgba(0,0,0,0.12)",
                  transition: { duration: 0.3 },
                }}
                className="flex flex-col items-center gap-4 p-6 bg-white dark:bg-zinc-900/50 rounded-2xl border border-slate-200/60 dark:border-zinc-800/60 shadow-sm cursor-default"
              >
                <motion.div
                  className={`p-4 ${item.bg} rounded-full ${item.iconColor}`}
                  whileHover={{ rotate: [0, -8, 8, -4, 0], scale: 1.12 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>
                <h3 className="text-lg font-black">{item.title}</h3>
                <p className="text-slate-500 dark:text-zinc-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;
