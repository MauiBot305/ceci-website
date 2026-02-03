
import products from './products';

// Helper to get random products for collections
const getCollectionProducts = (filterFn, count = 12) => {
  return products.filter(filterFn).sort(() => 0.5 - Math.random()).slice(0, count);
};

export const collections = {
  cecisPicks: {
    id: "cecis-picks",
    title: "Ceci's Picks",
    description: "Hand-selected favorites from our founder, Ceci Esteva, showcasing the pinnacle of luxury and style.",
    image: "https://images.unsplash.com/photo-1682823544362-b751e260e33c",
    products: getCollectionProducts(p => p.price > 1000)
  },
  newArrivals: {
    id: "new-arrivals",
    title: "New Arrivals",
    description: "Discover the latest additions to our luxury jewelry catalog.",
    image: "https://images.unsplash.com/photo-1650785468226-e415afc2bd9e",
    products: getCollectionProducts(p => p.id > 180)
  },
  bestSellers: {
    id: "best-sellers",
    title: "Best Sellers",
    description: "Our most coveted pieces, loved by you.",
    image: "https://images.unsplash.com/photo-1619525673983-81151d6cc193",
    products: getCollectionProducts(p => p.reviews > 50)
  },
  delicateMinimal: {
    id: "delicate-minimal",
    title: "Delicate & Minimal",
    description: "Subtle luxury for the understated aesthetic.",
    image: "https://images.unsplash.com/photo-1607705990913-46899c119f73",
    products: getCollectionProducts(p => p.style === "Minimalist" || p.style === "Delicate")
  },
  statementPieces: {
    id: "statement-pieces",
    title: "Statement Pieces",
    description: "Bold designs that demand attention.",
    image: "https://images.unsplash.com/photo-1650785468226-e415afc2bd9e",
    products: getCollectionProducts(p => p.style === "Statement")
  },
  layeringEssentials: {
    id: "layering-essentials",
    title: "Layering Essentials",
    description: "Foundational pieces designed to be stacked and styled together.",
    image: "https://images.unsplash.com/photo-1679156272446-30738eb5c4e7",
    products: getCollectionProducts(p => p.style === "Layering")
  },
  goldCollection: {
    id: "gold-collection",
    title: "Gold Collection",
    description: "Timeless warmth and radiance in 18k Gold Vermeil and Solid Gold.",
    image: "https://images.unsplash.com/photo-1682823540850-541887c8de3f",
    products: getCollectionProducts(p => p.metal === "Gold")
  },
  silverCollection: {
    id: "silver-collection",
    title: "Silver Collection",
    description: "Cool, crisp, and modern Sterling Silver pieces.",
    image: "https://images.unsplash.com/photo-1694617230540-f73ae0b9bda2",
    products: getCollectionProducts(p => p.metal === "Silver")
  },
  roseGoldCollection: {
    id: "rose-gold-collection",
    title: "Rose Gold Collection",
    description: "Blush-toned elegance for a romantic touch.",
    image: "https://images.unsplash.com/photo-1701777892936-84cfa8a67cdd",
    products: getCollectionProducts(p => p.metal === "Rose Gold")
  },
  bohoLuxe: {
    id: "boho-luxe",
    title: "Boho Luxe",
    description: "Free-spirited designs with a luxury finish.",
    image: "https://images.unsplash.com/photo-1696366428767-ae82b8a70da5",
    products: getCollectionProducts(p => p.style === "Boho")
  },
  everydayEssentials: {
    id: "everyday-essentials",
    title: "Everyday Essentials",
    description: "The pieces you'll never want to take off.",
    image: "https://images.unsplash.com/photo-1650447158190-048acb9b1060",
    products: getCollectionProducts(p => p.price < 500)
  },
  specialOccasion: {
    id: "special-occasion",
    title: "Special Occasion",
    description: "Extraordinary jewels for your most memorable moments.",
    image: "https://images.unsplash.com/photo-1579304107250-0aefb8b66041",
    products: getCollectionProducts(p => p.price > 1500)
  },
  completeTheLook: (productId) => {
    const currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return [];
    
    return products
      .filter(p => p.id !== productId && p.category !== currentProduct.category)
      .filter(p => p.metal === currentProduct.metal || p.style === currentProduct.style)
      .sort(() => 0.5 - Math.random()) 
      .slice(0, 4);
  }
};

export const collectionList = Object.values(collections).filter(c => typeof c !== 'function');

export default collections;
