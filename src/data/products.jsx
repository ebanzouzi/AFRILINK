// export const productsData = [
//   {
//     id: "cosm-1",
//     name: "Beurre de Karité & Cacao Premium",
//     category: "Cosmétiques",
//     price: 25.00,
//     rating: 4.8,
//     reviews: 124,
//     description: "Soin intensif hydratant aux extraits naturels locaux. Idéal pour nourrir la peau en profondeur.",
//     searchQuery: "shea butter cosmetics" // Le mot-clé pour Pexels
//   },
//   {
//     id: "cosm-2",
//     name: "Huile d'Avocat Pure",
//     category: "Cosmétiques",
//     price: 18.50,
//     rating: 4.5,
//     reviews: 89,
//     description: "Huile de pression à froid pour le corps et les cheveux, riche en vitamines et nutriments.",
//     searchQuery: "avocado oil cosmetic"
//   },
//   {
//     id: "cosm-3",
//     name: "Savon Artisanal Naturel",
//     category: "Cosmétiques",
//     price: 8.00,
//     rating: 4.7,
//     reviews: 56,
//     description: "Savon naturel purifiant et détoxifiant fabriqué de manière artisanale.",
//     searchQuery: "handmade soap packaging"
//   },
//   {
//     id: "art-1",
//     name: "Chaise Royale en Rotin",
//     category: "Artisanat",
//     price: 150.00,
//     rating: 4.9,
//     reviews: 32,
//     description: "Chaise traditionnelle tressée à la main. Confort et design authentique.",
//     searchQuery: "rattan chair furniture"
//   },
//   {
//     id: "art-2",
//     name: "Sculpture en Bois Traditionnelle",
//     category: "Artisanat",
//     price: 85.00,
//     rating: 5.0,
//     reviews: 18,
//     description: "Pièce unique d'art contemporain taillée dans du bois précieux poli.",
//     searchQuery: "african wooden sculpture"
//   },
//   {
//     id: "art-3",
//     name: "Vase en Argile / Poterie",
//     category: "Artisanat",
//     price: 45.00,
//     rating: 4.6,
//     reviews: 43,
//     description: "Poterie en argile cuite avec gravures géométriques faites main.",
//     searchQuery: "clay pottery vase"
//   }
// ];


const productsData = [
  {
    id: 1,
    name: "Huile de Baobab Pure",
    searchQuery: "baobab oil", // Utilisé pour la recherche d'images Pexels
    category: "Cosmétiques",
    price: 15, // Prix de base en Dollars/Euros (converti dynamiquement par ton Context)
    rating: 4.8,
    reviews: 24,
    origin: "Sénégal",
    stock: 8,
    description: "Une huile précieuse extraite des graines de baobab. Riche en vitamines A, D, E et F, elle nourrit intensément les peaux sèches et répare les cheveux abîmés."
  },
  {
    id: 2,
    name: "Beurre de Karité Brut",
    searchQuery: "shea butter",
    category: "Cosmétiques",
    price: 10,
    rating: 4.9,
    reviews: 42,
    origin: "Burkina Faso",
    stock: 15,
    description: "Beurre de karité 100% naturel, non raffiné et extrait traditionnellement. Idéal pour hydrater en profondeur le corps, le visage et calmer les irritations de la peau."
  },
  {
    id: 3,
    name: "Panier en Osier Tissé",
    searchQuery: "african woven basket",
    category: "Artisanat",
    price: 25,
    rating: 4.7,
    reviews: 18,
    origin: "Ghana",
    stock: 5,
    description: "Magnifique panier fait main par des artisans locaux avec des fibres végétales durables. Parfait comme objet de décoration ou panier de rangement élégant."
  },
  {
    id: 4,
    name: "Savon Noir Traditionnel",
    searchQuery: "african black soap",
    category: "Cosmétiques",
    price: 8,
    rating: 4.6,
    reviews: 31,
    origin: "Nigeria",
    stock: 20,
    description: "Fabriqué à partir de cendres de plantes locales et d'huiles végétales. Ce savon purifie la peau en profondeur, combat les imperfections et régule l'excès de sébum."
  },
  {
    id: 5,
    name: "Statue en Bois d'Ébène",
    searchQuery: "ebony wood sculpture",
    category: "Artisanat",
    price: 45,
    rating: 4.9,
    reviews: 12,
    origin: "Congo",
    stock: 3,
    description: "Une pièce d'art unique sculptée à la main dans du bois d'ébène véritable. Représente le savoir-faire ancestral et apporte une touche d'élégance à votre intérieur."
  }
];

// C'est cet export par défaut qui règle l'erreur !
export default productsData;