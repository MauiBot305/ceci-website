
import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, MessageCircle, Mail } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import CompleteTheLook from '@/components/CompleteTheLook';
import { Button } from '@/components/ui/button';
import { collections } from '@/data/collections';
import products from '@/data/products';

const HomePage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Featured look for homepage
  const featuredLookProduct = products.find(p => p.id === 101) || products[0];
  const featuredLookRecommendations = collections.completeTheLook(featuredLookProduct.id);

  return (
    <>
      <Helmet>
        <title>CECE | Luxury Jewelry by Ceci Esteva</title>
        <meta
          name="description"
          content="Handcrafted luxury jewelry curated by Ceci Esteva. Discover necklaces, earrings, and rings that define modern elegance."
        />
      </Helmet>

      <Navigation />

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg"
            alt="Ceci Esteva Lifestyle"
            className="w-full h-full object-cover object-center"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        <div className="relative h-full flex items-end justify-center pb-32 text-center container-custom">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl text-white space-y-8"
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 uppercase tracking-[0.2em] text-xs font-semibold backdrop-blur-sm">
              The 2024 Collection
            </span>
            <h1 className="font-bodoni text-6xl md:text-8xl leading-none tracking-tight drop-shadow-2xl">
              Golden<br/>Hour
            </h1>
            <p className="text-xl md:text-2xl text-white/90 font-light max-w-xl mx-auto leading-relaxed drop-shadow-md">
              Pieces designed to catch the light and capture the moment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                asChild
                className="bg-white text-cece-black hover:bg-cece-ivory text-lg px-12 py-7 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 uppercase tracking-widest font-semibold"
              >
                <Link to="/shop">Shop Collection</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Ceci's Picks */}
      <section className="section-padding bg-cece-ivory/30 fade-in-section opacity-0">
        <div className="container-custom">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <span className="text-cece-deep-aqua uppercase tracking-widest text-xs font-bold">Curated by Founder</span>
            <h2 className="font-bodoni text-4xl md:text-5xl text-cece-black">
              {collections.cecisPicks.title}
            </h2>
            <p className="text-lg text-cece-gray font-light max-w-2xl">
              "These pieces are close to my heart. Selected for their timeless beauty and the story they tell." — Ceci
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {collections.cecisPicks.products.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-cece-black text-cece-black hover:bg-cece-black hover:text-white rounded-none px-12 py-6">
               <Link to="/shop">View All Picks</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* New Arrivals & Best Sellers Grid with Lifestyle */}
      <section className="section-padding bg-white fade-in-section opacity-0">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
             {/* New Arrivals */}
             <div className="space-y-8">
               <div className="flex justify-between items-end border-b border-cece-border pb-4">
                 <h3 className="font-bodoni text-3xl text-cece-black">New Arrivals</h3>
                 <Link to="/shop?sort=new" className="text-sm uppercase tracking-wider text-cece-deep-aqua hover:text-cece-black transition-colors">Shop All</Link>
               </div>
               {/* Featured Lifestyle Image for New Arrivals */}
               <div className="rounded-xl overflow-hidden shadow-lg mb-6 h-80 relative group cursor-pointer">
                 <Link to="/shop?sort=new">
                    <img 
                      src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/34eeab873a1b1244140cc32c606d8f08.jpg" 
                      alt="New Arrivals Lifestyle" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-6 left-6 text-white">
                        <span className="uppercase tracking-widest text-xs font-bold">Just In</span>
                        <h4 className="font-bodoni text-2xl">The Statement Edit</h4>
                    </div>
                 </Link>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 {collections.newArrivals.products.slice(0, 4).map((product) => (
                   <ProductCard key={product.id} product={product} />
                 ))}
               </div>
             </div>

             {/* Best Sellers */}
             <div className="space-y-8">
               <div className="flex justify-between items-end border-b border-cece-border pb-4">
                 <h3 className="font-bodoni text-3xl text-cece-black">Best Sellers</h3>
                 <Link to="/shop?sort=best-sellers" className="text-sm uppercase tracking-wider text-cece-deep-aqua hover:text-cece-black transition-colors">Shop All</Link>
               </div>
               {/* Featured Lifestyle Image for Best Sellers */}
               <div className="rounded-xl overflow-hidden shadow-lg mb-6 h-80 relative group cursor-pointer">
                 <Link to="/shop?sort=best-sellers">
                   <img 
                     src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/7b1c182d85febea46c5afd53a2e34983.jpg" 
                     alt="Best Sellers Lifestyle" 
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                     loading="lazy"
                   />
                   <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                   <div className="absolute bottom-6 left-6 text-white">
                        <span className="uppercase tracking-widest text-xs font-bold">Most Loved</span>
                        <h4 className="font-bodoni text-2xl">Everyday Icons</h4>
                    </div>
                 </Link>
               </div>
               <div className="grid grid-cols-2 gap-4">
                 {collections.bestSellers.products.slice(0, 4).map((product) => (
                   <ProductCard key={product.id} product={product} />
                 ))}
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Complete the Look Integration */}
      <CompleteTheLook mainProduct={featuredLookProduct} recommendations={featuredLookRecommendations} />

      {/* Shop by Style */}
      <section className="section-padding bg-cece-ivory/50 fade-in-section opacity-0">
        <div className="container-custom">
          <h2 className="font-bodoni text-4xl text-center mb-16">Find Your Style</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
             {['Delicate', 'Statement', 'Layering', 'Boho'].map((style, idx) => (
               <Link key={style} to={`/shop?style=${style}`} className="group block text-center">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl mb-4 shadow-md mx-auto relative">
                    <img 
                      src={idx === 0 ? "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/148b8ccc782a6afafd0089f40802012c.jpg" : 
                           idx === 1 ? "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/c3ceacc30eeaf5f305c82ddc510a344c.jpg" :
                           idx === 2 ? "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/3ddbd0a7b71c8164ea41920c6e4c2847.jpg" :
                                       "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg"
                      } 
                      alt={style}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                    <div className="absolute bottom-4 left-0 right-0 text-white">
                        <h3 className="font-bodoni text-2xl drop-shadow-md">{style}</h3>
                    </div>
                  </div>
               </Link>
             ))}
          </div>
        </div>
      </section>

      {/* Social & Newsletter */}
      <section className="py-24 bg-white fade-in-section opacity-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Instagram */}
            <div className="bg-gradient-to-br from-cece-ivory to-white p-12 rounded-3xl border border-cece-border shadow-sm text-center">
              <Instagram className="w-10 h-10 mx-auto text-cece-black mb-6" />
              <h3 className="font-bodoni text-3xl mb-4">@the.goldensunbeam</h3>
              <p className="text-cece-gray mb-8">Join our community for daily inspiration, styling tips, and exclusive previews.</p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                 <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/094726f7ae5410fae53b170518f1adb9.jpg" alt="IG 1" className="aspect-square object-cover rounded-lg" loading="lazy" />
                 <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/cc692b15a377c9b0871953ba081d8f63.jpg" alt="IG 2" className="aspect-square object-cover rounded-lg" loading="lazy" />
                 <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/1989c654ac56c1074e18513909cdd3b7.jpg" alt="IG 3" className="aspect-square object-cover rounded-lg" loading="lazy" />
              </div>
              <Button asChild className="bg-cece-black text-white hover:bg-cece-gray w-full py-6">
                <a href="https://instagram.com/the.goldensunbeam" target="_blank" rel="noreferrer">Follow Us</a>
              </Button>
            </div>

            {/* Newsletter & Concierge */}
            <div className="space-y-8">
               {/* WhatsApp */}
               <div className="bg-cece-deep-aqua p-10 rounded-3xl text-white shadow-lg relative overflow-hidden group hover:shadow-xl transition-shadow cursor-pointer" onClick={() => window.open('https://wa.me/543058505535', '_blank')}>
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
                 <MessageCircle className="w-10 h-10 mb-4" />
                 <h3 className="font-bodoni text-3xl mb-2">Styling Concierge</h3>
                 <p className="text-white/90 mb-4">Need help finding the perfect gift? Chat directly with Ceci and our team.</p>
                 <span className="font-bold underline">Start WhatsApp Chat →</span>
               </div>

               {/* Newsletter */}
               <div className="bg-cece-black p-10 rounded-3xl text-white shadow-lg relative overflow-hidden">
                 <Mail className="w-10 h-10 mb-4 text-cece-pastel-pink" />
                 <h3 className="font-bodoni text-3xl mb-2">The Golden Letter</h3>
                 <p className="text-white/70 mb-6">Subscribe to receive 10% off your first luxury order.</p>
                 <div className="flex gap-2">
                   <input 
                     type="email" 
                     placeholder="Your email address" 
                     className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-cece-aqua"
                   />
                   <Button className="bg-cece-aqua text-cece-black hover:bg-white font-bold">Join</Button>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;
