
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, Shield, Heart, ArrowLeft, ArrowRight, ZoomIn } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import QuantitySelector from '@/components/QuantitySelector';
import ProductCard from '@/components/ProductCard';
import CompleteTheLook from '@/components/CompleteTheLook';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useToast } from '@/components/ui/use-toast';
import products from '@/data/products';
import { collections } from '@/data/collections';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { toast } = useToast();

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <>
        <Navigation />
        <div className="container-custom py-24 text-center min-h-[50vh] flex flex-col justify-center">
          <h1 className="font-bodoni text-4xl text-cece-black mb-4">Product Not Found</h1>
          <Button asChild className="bg-cece-deep-aqua hover:bg-cece-aqua text-white mx-auto">
            <Link to="/shop">Back to Collection</Link>
          </Button>
        </div>
        <Footer />
      </>
    );
  }

  const recommendations = collections.completeTheLook(product.id);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedVariant, 1);
    toast({
      title: 'Added to Cart',
      description: `${product.name} - ${selectedVariant.color} has been added.`,
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <>
      <Helmet>
        <title>{product.name} | CECE Luxury Jewelry</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-cece-gray flex items-center gap-2">
          <Link to="/" className="hover:text-cece-black">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-cece-black">Jewelry</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category.toLowerCase()}`} className="hover:text-cece-black">{product.category}</Link>
          <span>/</span>
          <span className="text-cece-black font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          {/* Gallery Carousel */}
          <div className="space-y-4">
             <div className="relative aspect-[4/5] bg-cece-ivory/20 rounded-xl overflow-hidden group">
               <img 
                 src={product.images[currentImageIndex]} 
                 alt={`${product.name} view ${currentImageIndex + 1}`} 
                 className="w-full h-full object-cover transition-transform duration-500 hover:scale-125 cursor-zoom-in"
                 loading="eager"
               />
               
               {/* Zoom Hint */}
               <div className="absolute top-4 right-4 bg-white/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <ZoomIn className="w-5 h-5 text-cece-black" />
               </div>

               {/* Navigation Arrows */}
               {product.images.length > 1 && (
                 <>
                   <button 
                     onClick={prevImage}
                     className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white z-10"
                   >
                     <ArrowLeft className="w-5 h-5 text-cece-black" />
                   </button>
                   <button 
                     onClick={nextImage}
                     className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white z-10"
                   >
                     <ArrowRight className="w-5 h-5 text-cece-black" />
                   </button>
                 </>
               )}
             </div>

             {/* Thumbnails */}
             {product.images.length > 1 && (
               <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x">
                 {product.images.map((img, idx) => (
                   <button
                     key={idx}
                     onClick={() => setCurrentImageIndex(idx)}
                     className={`snap-start relative flex-shrink-0 w-20 aspect-square rounded-lg overflow-hidden border-2 transition-all ${currentImageIndex === idx ? 'border-cece-deep-aqua opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}`}
                   >
                     <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                   </button>
                 ))}
               </div>
             )}
          </div>

          {/* Details */}
          <div className="space-y-8 pt-4">
            <div>
              <h1 className="font-bodoni text-4xl md:text-5xl text-cece-black mb-3 leading-tight">{product.name}</h1>
              <div className="flex justify-between items-end border-b border-cece-border pb-6">
                <div className="text-3xl font-light text-cece-black">${product.price.toLocaleString()}</div>
                <div className="flex items-center gap-2 text-sm">
                    <div className="flex text-cece-black">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-cece-border'}`} />
                      ))}
                    </div>
                    <span className="text-cece-gray underline">{product.reviews} Reviews</span>
                </div>
              </div>
            </div>

            <p className="text-lg text-cece-gray font-light leading-relaxed">
              {product.description}
            </p>

            {/* Selectors */}
            <div className="space-y-8">
              {/* Metal/Color */}
              <div>
                <span className="block text-sm uppercase tracking-wider text-cece-black mb-4 font-medium">
                  Select Metal: <span className="text-cece-gray font-normal capitalize">{selectedVariant.color}</span>
                </span>
                <div className="flex flex-wrap gap-4">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`
                        w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all
                        ${selectedVariant.id === variant.id
                          ? 'border-cece-black ring-1 ring-cece-black ring-offset-2'
                          : 'border-transparent hover:border-cece-border'
                        }
                      `}
                      title={variant.color}
                    >
                      <span 
                        className={`block w-10 h-10 rounded-full border border-cece-border/20 shadow-inner`}
                        style={{
                          background: variant.color === 'Gold' ? 'linear-gradient(135deg, #FFD700 0%, #FDB931 100%)' :
                                      variant.color === 'Silver' ? 'linear-gradient(135deg, #E0E0E0 0%, #BDBDBD 100%)' :
                                      variant.color === 'Rose Gold' ? 'linear-gradient(135deg, #E0BFB8 0%, #B76E79 100%)' :
                                      variant.color === 'White Gold' ? 'linear-gradient(135deg, #F0F0F0 0%, #D8D8D8 100%)' :
                                      'linear-gradient(135deg, #E0E0E0 0%, #FFD700 100%)' // Mixed
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={!selectedVariant.inStock}
                  className="flex-1 bg-cece-black hover:bg-cece-gray text-white text-lg h-16 rounded-none uppercase tracking-widest"
                >
                  {selectedVariant.inStock ? 'Add to Collection' : 'Sold Out'}
                </Button>
                <Button
                  onClick={() => toggleWishlist(product)}
                  variant="outline"
                  className={`h-16 w-16 rounded-none border-cece-border ${inWishlist ? 'bg-cece-pastel-pink/10 border-cece-pastel-pink text-cece-pastel-pink' : ''}`}
                >
                  <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
                </Button>
              </div>

              {/* Value Props */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm text-cece-gray font-light">
                <div className="flex items-center gap-3">
                  <Truck className="w-5 h-5 text-cece-black" />
                  <span>Complimentary Shipping</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-cece-black" />
                  <span>Lifetime Authenticity Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info Tabs */}
        <div className="max-w-5xl mx-auto mb-24">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="w-full justify-center border-b border-cece-border rounded-none bg-transparent h-auto p-0 gap-12">
              <TabsTrigger value="details" className="font-bodoni text-xl px-4 py-6 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cece-black rounded-none transition-all">Details & Craftsmanship</TabsTrigger>
              <TabsTrigger value="styling" className="font-bodoni text-xl px-4 py-6 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cece-black rounded-none transition-all">Styling Guide</TabsTrigger>
              <TabsTrigger value="delivery" className="font-bodoni text-xl px-4 py-6 data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-cece-black rounded-none transition-all">Delivery & Returns</TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="pt-12 animate-fade-in">
               <div className="grid md:grid-cols-2 gap-12">
                 <div>
                   <h3 className="font-bodoni text-2xl mb-6">Materials & Dimensions</h3>
                   <ul className="space-y-4 text-cece-gray font-light">
                     <li className="flex justify-between border-b border-cece-border pb-2">
                       <span>Primary Material</span>
                       <span className="text-cece-black">{product.materials[0]}</span>
                     </li>
                     <li className="flex justify-between border-b border-cece-border pb-2">
                       <span>Gemstones</span>
                       <span className="text-cece-black">{product.materials.slice(1).join(', ') || 'None'}</span>
                     </li>
                     <li className="flex justify-between border-b border-cece-border pb-2">
                       <span>Style</span>
                       <span className="text-cece-black">{product.style}</span>
                     </li>
                     <li className="flex justify-between border-b border-cece-border pb-2">
                       <span>Collection</span>
                       <span className="text-cece-black">{product.collection}</span>
                     </li>
                   </ul>
                 </div>
                 <div>
                   <h3 className="font-bodoni text-2xl mb-6">Care Instructions</h3>
                   <p className="text-cece-gray leading-relaxed mb-4">
                     {product.care}
                   </p>
                   <p className="text-cece-gray text-sm italic">
                     Note: Luxury jewelry requires gentle handling. We recommend removing pieces before swimming, bathing, or applying perfumes.
                   </p>
                 </div>
               </div>
            </TabsContent>

            <TabsContent value="styling" className="pt-12 animate-fade-in">
              <div className="bg-cece-ivory/20 p-8 md:p-12 text-center rounded-xl">
                <h3 className="font-bodoni text-3xl mb-6">How to Wear It</h3>
                <p className="text-xl text-cece-black/80 font-light italic max-w-2xl mx-auto mb-8">
                  "{product.styling}"
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto opacity-90">
                   <div className="aspect-[4/5] bg-white rounded-lg overflow-hidden shadow-sm">
                      <img src={product.images[1]} alt="Styling 1" className="w-full h-full object-cover" />
                   </div>
                   <div className="aspect-[4/5] bg-white rounded-lg overflow-hidden shadow-sm">
                      <img src={product.images[2] || product.images[0]} alt="Styling 2" className="w-full h-full object-cover" />
                   </div>
                   <div className="aspect-[4/5] bg-white rounded-lg overflow-hidden shadow-sm">
                      <img src={product.images[3] || product.images[0]} alt="Styling 3" className="w-full h-full object-cover" />
                   </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="delivery" className="pt-12 animate-fade-in">
              <div className="max-w-2xl mx-auto space-y-8">
                 <div className="flex gap-6">
                   <Truck className="w-8 h-8 text-cece-black flex-shrink-0" />
                   <div>
                     <h4 className="font-bodoni text-xl mb-2">Complimentary Global Shipping</h4>
                     <p className="text-cece-gray font-light">
                       All orders are shipped via insured express delivery. Signature required upon delivery for your security.
                     </p>
                   </div>
                 </div>
                 <div className="flex gap-6">
                   <Shield className="w-8 h-8 text-cece-black flex-shrink-0" />
                   <div>
                     <h4 className="font-bodoni text-xl mb-2">30-Day Returns</h4>
                     <p className="text-cece-gray font-light">
                       We accept returns or exchanges for unworn items in original packaging within 30 days of delivery.
                     </p>
                   </div>
                 </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Complete the Look Integration */}
        <CompleteTheLook mainProduct={product} recommendations={recommendations} />
      </div>

      <Footer />
    </>
  );
};

export default ProductPage;
