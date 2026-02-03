
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';

const ProductCard = ({ product }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const inWishlist = isInWishlist(product.id);
  const [isHovered, setIsHovered] = useState(false);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product);
    toast({
      title: added ? "Added to Wishlist" : "Removed from Wishlist",
      description: added ? `${product.name} saved for later` : `${product.name} removed`,
    });
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants[0];
    addToCart(product, defaultVariant, 1);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart`,
    });
  };

  // Logic to prefer a lifestyle image as the secondary image
  const primaryImage = product.images[0];
  const secondaryImage = product.images.find((img, idx) => idx > 0 && img.includes('horizons-cdn')) || product.images[1] || primaryImage;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-t-xl aspect-[4/5] bg-cece-ivory/20">
          {/* Image Slideshow on Hover */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src={primaryImage}
              alt={product.name}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isHovered ? 'opacity-0' : 'opacity-100'}`}
              loading="lazy"
            />
            <img
              src={secondaryImage}
              alt={`${product.name} styling`}
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
            />
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.collection === "Ceci's Picks" && (
              <span className="bg-cece-deep-aqua text-white text-[10px] uppercase font-bold px-2 py-1 rounded shadow-sm">
                Ceci's Pick
              </span>
            )}
            {product.category === "Jewelry" && product.price > 100 && (
              <span className="bg-cece-black text-white text-[10px] uppercase font-bold px-2 py-1 rounded shadow-sm">
                Luxury
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors z-20"
          >
            <Heart
              className={`w-4 h-4 ${inWishlist ? 'fill-cece-pastel-pink text-cece-pastel-pink' : 'text-cece-gray'}`}
            />
          </button>

          {/* Quick Actions Overlay */}
          <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'} z-20`}>
            <Button
              onClick={handleQuickAdd}
              size="sm"
              className="w-full bg-white text-cece-black hover:bg-cece-ivory border-none shadow-lg"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Quick Add
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs uppercase tracking-wider text-cece-gray/80 mb-1">
                {product.category}
              </p>
              <h3 className="font-bodoni text-lg text-cece-black leading-tight group-hover:text-cece-deep-aqua transition-colors">
                {product.name}
              </h3>
            </div>
            <p className="font-medium text-cece-black text-lg">
              ${product.price}
            </p>
          </div>

          {/* Color/Variant Indicators */}
          <div className="flex items-center gap-2 pt-1">
            {product.variants.slice(0, 3).map((v, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full border border-cece-border ${i === 0 ? 'ring-1 ring-cece-gray ring-offset-1' : ''}`}
                style={{ backgroundColor: v.color.toLowerCase().includes('gold') ? '#FFD700' : v.color.toLowerCase().includes('silver') ? '#C0C0C0' : '#E5E5E5' }}
                title={v.color}
              />
            ))}
            {product.variants.length > 3 && (
              <span className="text-xs text-cece-gray">+{product.variants.length - 3}</span>
            )}
          </div>

          {product.rating && (
            <div className="flex items-center gap-1 text-xs text-cece-gray pt-1">
              <span className="text-cece-deep-aqua">★</span>
              <span>{product.rating}</span>
              <span>({product.reviews})</span>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
