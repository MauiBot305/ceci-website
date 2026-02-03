
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';

const CompleteTheLook = ({ mainProduct, recommendations }) => {
  if (!recommendations || recommendations.length === 0) return null;

  // Use a lifestyle image from the main product if available, otherwise fallback
  const lifestyleImage = mainProduct.images.find(img => img.includes('horizons-cdn')) || mainProduct.images[1] || mainProduct.images[0];

  return (
    <section className="py-24 bg-cece-ivory/30">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          {/* Lifestyle Visual */}
          <div className="w-full md:w-1/3 sticky top-32">
            <h2 className="font-bodoni text-4xl text-cece-black mb-6">Complete the Look</h2>
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-xl mb-6 group">
              <img 
                src={lifestyleImage} 
                alt="Style Inspiration" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              <div className="absolute bottom-6 left-6 right-6">
                 <span className="text-white/80 uppercase tracking-widest text-xs font-semibold mb-2 block">Styling Note</span>
                 <p className="text-white font-bodoni text-2xl leading-tight drop-shadow-md">
                   {mainProduct.styling || "Layer textures and mix metals to create a story that is uniquely yours."}
                 </p>
              </div>
            </div>
          </div>

          {/* Recommended Products Grid */}
          <div className="w-full md:w-2/3">
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {recommendations.slice(0, 4).map((product, index) => (
                 <motion.div
                   key={product.id}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.5, delay: index * 0.1 }}
                   viewport={{ once: true }}
                 >
                   <ProductCard product={product} />
                 </motion.div>
               ))}
             </div>
             
             <div className="mt-12 text-center md:text-left">
               <Link 
                 to="/shop" 
                 className="inline-flex items-center gap-2 text-cece-deep-aqua uppercase tracking-widest text-sm font-semibold hover:text-cece-black transition-colors"
               >
                 Explore More Styles <ArrowRight className="w-4 h-4" />
               </Link>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CompleteTheLook;
