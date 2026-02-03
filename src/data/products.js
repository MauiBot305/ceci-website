
// Lifestyle images from user input
const lifestyleImages = [
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/fc48c7149d54aa61eac1bf0880f5d163.jpg", // Necklace detail
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/8b49e05d4b751151663d7cc982d0b3a8.jpg", // Dark background necklace
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/c3ceacc30eeaf5f305c82ddc510a344c.jpg", // Sunglasses
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/34eeab873a1b1244140cc32c606d8f08.jpg", // Plaid shirt cross
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg", // Curly hair portrait
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/5d28e18d58a4159817f4a759fbdcc7d6.jpg", // Close up neck
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/148b8ccc782a6afafd0089f40802012c.jpg", // Profile headpiece
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/1989c654ac56c1074e18513909cdd3b7.jpg", // Hoodie cross
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a649cf1d99e7456f68caa979d0c65463.jpg", // Nails and chain
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/7b1c182d85febea46c5afd53a2e34983.jpg", // Blue headscarf
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/e6e09a505dcaad13f773560faa9f7e3c.jpg", // Texture close up
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/3ddbd0a7b71c8164ea41920c6e4c2847.jpg", // Layered chains
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/c28d20ffc15cf6952ed554733f01f02a.jpg", // Floral dress necklace
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/cc692b15a377c9b0871953ba081d8f63.jpg", // Denim jacket layers
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/63cb338236365e7ed2122e9386ea65a1.jpg", // Male model knitwear
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/0c46f2e044557b08a433cd4d44c20b86.jpg", // Beaded colorful
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/8e089ddeced8cd7c026fd9c64b28e9ba.jpg", // Gold pendant rattle
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/d46fcf43a50e4708ff954678d0ad3c6e.jpg", // Layered choker
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/89ea68abc50529ce6f874df5d227ffa3.jpg", // Emerald necklace
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/63d8faf1ab24b3f27e078fb3fc81c22f.jpg", // Pride tag
  "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/446c03c2a0d424f667eb41e1b01f0b7a.jpg", // Two women colorful
];

const productImages = {
  gold: [
    "https://images.unsplash.com/photo-1682823544362-b751e260e33c",
    "https://images.unsplash.com/photo-1674526283171-541615a5dd13",
    "https://images.unsplash.com/photo-1650785468226-e415afc2bd9e",
    "https://images.unsplash.com/photo-1680690935158-7b7f2d5259dd",
    "https://images.unsplash.com/photo-1590548784585-643d2b9f2925"
  ],
  silver: [
    "https://images.unsplash.com/photo-1679156272446-30738eb5c4e7",
    "https://images.unsplash.com/photo-1694617230540-f73ae0b9bda2",
    "https://images.unsplash.com/photo-1630871615202-aeadaf847f77",
    "https://images.unsplash.com/photo-1619525673983-81151d6cc193",
    "https://images.unsplash.com/photo-1673417168620-a064b7eb58df"
  ],
  earrings: [
    "https://images.unsplash.com/photo-1639575082080-bf84aff31250",
    "https://images.unsplash.com/photo-1588444650733-d0767b753fc8",
    "https://images.unsplash.com/photo-1626784213922-d9f1e050cf8f",
    "https://images.unsplash.com/photo-1638734205377-f21045bf6ebe"
  ],
  rings: [
    "https://images.unsplash.com/photo-1655038408567-88ad969d4838",
    "https://images.unsplash.com/photo-1678924721537-9d7902389c8e",
    "https://images.unsplash.com/photo-1614345479305-3f7b2df6b909",
    "https://images.unsplash.com/photo-1662376993778-1a1e6ecd9df2"
  ]
};

// Helper to get diverse image set (Product + Lifestyle)
const getImages = (type, count = 6) => {
  const source = productImages[type] || productImages.gold;
  const result = [];
  
  // 1. Primary Product Shot
  result.push(source[Math.floor(Math.random() * source.length)]);
  
  // 2. Lifestyle Shot (High Priority for Hover)
  result.push(lifestyleImages[Math.floor(Math.random() * lifestyleImages.length)]);
  
  // 3-6. Mix of Product and Lifestyle
  for (let i = 0; i < count - 2; i++) {
    const useLifestyle = Math.random() > 0.6; // 40% chance of another lifestyle shot
    if (useLifestyle) {
      result.push(lifestyleImages[Math.floor(Math.random() * lifestyleImages.length)]);
    } else {
      result.push(source[Math.floor(Math.random() * source.length)]);
    }
  }
  
  // Ensure unique images
  return [...new Set(result)];
};

// Helper to generate variants
const generateVariants = (colors) => {
  return colors.map(c => ({
    id: Math.random().toString(36).substr(2, 9),
    color: c,
    inStock: true,
    quantity: Math.floor(Math.random() * 20) + 5
  }));
};

const styles = ["Delicate", "Statement", "Boho", "Minimalist", "Layering"];
const metals = ["Gold", "Silver", "Rose Gold", "Mixed Metals"];

// Generate 100+ Products
const generateProducts = () => {
  const products = [];
  let id = 100;

  // 1. Necklaces (25 items)
  const necklaceTypes = ["Chain", "Pendant", "Choker", "Lariat", "Collar"];
  for (let i = 0; i < 25; i++) {
    const metal = metals[Math.floor(Math.random() * metals.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const type = necklaceTypes[Math.floor(Math.random() * necklaceTypes.length)];
    
    products.push({
      id: id++,
      name: `${style} ${metal} ${type}`,
      category: "Necklaces",
      price: Math.floor(Math.random() * (3500 - 150) + 150),
      description: `A stunning ${style.toLowerCase()} ${type.toLowerCase()} crafted from premium ${metal.toLowerCase()}. Designed to be worn alone or layered, this piece captures the essence of modern luxury with a touch of ${style.toLowerCase()} flair.`,
      styling: "Best worn with a deep V-neck or layered over a turtleneck. Mix metals for a contemporary look.",
      images: getImages(metal === "Silver" ? "silver" : "gold"),
      metal: metal,
      style: style,
      materials: [`18k ${metal} Vermeil`, "Ethically Sourced Gemstones"],
      rating: (Math.random() * (5 - 4.5) + 4.5).toFixed(1),
      reviews: Math.floor(Math.random() * 100),
      variants: generateVariants([metal]),
      care: "Clean with a soft cloth. Store in a dry place away from direct sunlight.",
      dimensions: "18-20 inches adjustable chain",
      collection: i < 5 ? "Ceci's Picks" : i < 10 ? "New Arrivals" : i < 15 ? "Best Sellers" : "Gold Collection"
    });
  }

  // 2. Bracelets (22 items)
  const braceletTypes = ["Cuff", "Bangle", "Tennis Bracelet", "Chain Link", "Beaded"];
  for (let i = 0; i < 22; i++) {
    const metal = metals[Math.floor(Math.random() * metals.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const type = braceletTypes[Math.floor(Math.random() * braceletTypes.length)];

    products.push({
      id: id++,
      name: `${metal} ${type} ${style === "Boho" ? "Stack" : ""}`,
      category: "Bracelets",
      price: Math.floor(Math.random() * (2500 - 150) + 150),
      description: `Elegant ${type.toLowerCase()} designed for the modern muse. Wear solo for a minimal statement or stack for a curated, eclectic look.`,
      styling: "Stack multiple cuffs for a bold arm party, or wear a single delicate chain for understated elegance.",
      images: getImages(metal === "Silver" ? "silver" : "gold"),
      metal: metal,
      style: style,
      materials: [`Sterling Silver`, `14k ${metal}`],
      rating: (Math.random() * (5 - 4.5) + 4.5).toFixed(1),
      reviews: Math.floor(Math.random() * 80),
      variants: generateVariants(metal === "Mixed Metals" ? ["Gold", "Silver"] : [metal]),
      care: "Avoid contact with perfumes and lotions to maintain shine.",
      dimensions: "6.5 inches + 1 inch extender",
      collection: i < 5 ? "Layering Essentials" : "Everyday Essentials"
    });
  }

  // 3. Earrings (22 items)
  const earringTypes = ["Hoops", "Studs", "Drop Earrings", "Chandelier", "Ear Cuff"];
  for (let i = 0; i < 22; i++) {
    const metal = metals[Math.floor(Math.random() * metals.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const type = earringTypes[Math.floor(Math.random() * earringTypes.length)];

    products.push({
      id: id++,
      name: `${style} ${metal} ${type}`,
      category: "Earrings",
      price: Math.floor(Math.random() * (1500 - 150) + 150),
      description: `Frame your face with these exquisite ${type.toLowerCase()}. Light-catching and timeless, they transition effortlessly from day to night.`,
      styling: "Pair with a messy bun to let them shine, or wear with slicked-back hair for a dramatic effect.",
      images: getImages("earrings"),
      metal: metal,
      style: style,
      materials: [`14k Solid ${metal}`, "Freshwater Pearls"],
      rating: (Math.random() * (5 - 4.6) + 4.6).toFixed(1),
      reviews: Math.floor(Math.random() * 150),
      variants: generateVariants(["Gold", "Silver", "Rose Gold"]),
      care: "Remove before sleeping or showering.",
      dimensions: "Various sizes available",
      collection: i < 5 ? "Statement Pieces" : "Delicate & Minimal"
    });
  }

  // 4. Rings (16 items)
  const ringTypes = ["Signet", "Stacking Band", "Cocktail Ring", "Midi Ring", "Solitaire"];
  for (let i = 0; i < 16; i++) {
    const metal = metals[Math.floor(Math.random() * metals.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const type = ringTypes[Math.floor(Math.random() * ringTypes.length)];

    products.push({
      id: id++,
      name: `${metal} ${type}`,
      category: "Rings",
      price: Math.floor(Math.random() * (3000 - 200) + 200),
      description: `A symbol of elegance and personal style. This ${type.toLowerCase()} is crafted to perfection with attention to every detail.`,
      styling: "Mix and match metals on different fingers for a modern, curated hand stack.",
      images: getImages("rings"),
      metal: metal,
      style: style,
      materials: [`18k ${metal}`, "VS1 Diamonds"],
      rating: (Math.random() * (5 - 4.7) + 4.7).toFixed(1),
      reviews: Math.floor(Math.random() * 60),
      variants: generateVariants(["Gold", "Silver"]),
      care: "Professional cleaning recommended annually.",
      dimensions: "Sizes 5-9 available",
      collection: "Special Occasion"
    });
  }

  // 5. Body Jewelry (8 items)
  for (let i = 0; i < 8; i++) {
    const metal = "Gold";
    const type = i % 2 === 0 ? "Belly Chain" : "Shoulder Draping";
    
    products.push({
      id: id++,
      name: `Luxe ${type}`,
      category: "Body Jewelry",
      price: Math.floor(Math.random() * (1200 - 300) + 300),
      description: `Adorn your body with this exquisite ${type.toLowerCase()}. Perfect for beach days, festivals, or evening galas under a slip dress.`,
      styling: "Wear over a bikini for poolside glamour or under a cropped blazer for an edgy night out.",
      images: getImages("gold"), // Fallback to gold images but mixed with lifestyle
      metal: metal,
      style: "Boho",
      materials: ["14k Gold Vermeil", "Crystals"],
      rating: "5.0",
      reviews: Math.floor(Math.random() * 30),
      variants: generateVariants(["Gold"]),
      care: "Rinse immediately after salt water exposure.",
      dimensions: "One size fits most (Adjustable)",
      collection: "Boho Luxe"
    });
  }

  // 6. Anklets (10 items)
  for (let i = 0; i < 10; i++) {
    const metal = i % 2 === 0 ? "Gold" : "Silver";
    
    products.push({
      id: id++,
      name: `${metal} Chain Anklet`,
      category: "Anklets",
      price: Math.floor(Math.random() * (400 - 150) + 150),
      description: `Summer never ends with this delicate ${metal.toLowerCase()} anklet. A subtle shimmer for your every step.`,
      styling: "Perfect with sandals or bare feet. Layer with a woven anklet for a textured look.",
      images: getImages(metal === "Silver" ? "silver" : "gold"),
      metal: metal,
      style: "Minimalist",
      materials: [`${metal} Plated`],
      rating: "4.8",
      reviews: Math.floor(Math.random() * 45),
      variants: generateVariants([metal]),
      care: "Avoid harsh chemicals and chlorine.",
      dimensions: "9 inches + 1 inch extender",
      collection: "Everyday Essentials"
    });
  }

  return products;
};

export const products = generateProducts();

export default products;
