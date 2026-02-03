
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Instagram, ArrowRight, MessageCircle } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Newsletter from '@/components/Newsletter';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>Our Story - Ceci Esteva | CECE Luxury</title>
        <meta
          name="description"
          content="Meet Ceci Esteva, the visionary behind CECE. Discover her journey from Argentina to Miami and her mission to redefine luxury jewelry."
        />
      </Helmet>

      <Navigation />

      {/* Hero */}
      <section className="relative h-[85vh] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg"
            alt="Ceci Esteva Portrait"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl text-white space-y-8"
          >
            <span className="text-cece-aqua uppercase tracking-[0.2em] text-sm font-semibold">The Founder</span>
            <h1 className="font-bodoni text-6xl md:text-8xl leading-none">
              Ceci<br/>Esteva
            </h1>
            <div className="w-24 h-1 bg-cece-deep-aqua" />
            <p className="text-xl text-white/90 font-light leading-relaxed">
              Bringing the vibrant soul of Latin America to the world of fine jewelry. A story of heritage, passion, and uncompromising luxury.
            </p>
            <div className="flex gap-4 pt-4">
              <Button asChild className="bg-white text-cece-black hover:bg-cece-ivory rounded-none px-8 py-6">
                <a href="https://instagram.com/the.goldensunbeam" target="_blank" rel="noreferrer">
                  <Instagram className="w-4 h-4 mr-2" />
                  @the.goldensunbeam
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Narrative Section - Ceci's Journey */}
      <section className="section-padding bg-cece-ivory/20 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <h2 className="font-bodoni text-5xl text-cece-black leading-tight">
                From Buenos Aires <br/>
                <span className="text-cece-deep-aqua italic">to Miami Beach</span>
              </h2>
              <div className="space-y-6 text-lg text-cece-gray font-light leading-relaxed">
                <p>
                  My obsession with jewelry began in the antique markets of San Telmo, Buenos Aires. I was captivated by how a single piece of gold could tell a story spanning generations.
                </p>
                <p>
                  Growing up surrounded by the bold elegance of Latin American women, I learned that jewelry is never just an accessory—it is armor, it is history, and it is a declaration of self.
                </p>
                <p>
                  When I moved to Miami, I wanted to bridge these two worlds: the old-world craftsmanship of my heritage and the modern, sun-drenched luxury of coastal living. CECE was born from this desire to create pieces that feel both timeless and thrillingly new.
                </p>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8" 
                alt="Signature" 
                className="h-24 opacity-80" 
              />
            </div>
            
            <div className="relative">
              <div className="absolute top-8 -right-8 w-full h-full border-2 border-cece-deep-aqua/20 z-0" />
              <img 
                src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/7b1c182d85febea46c5afd53a2e34983.jpg" 
                alt="Ceci Lifestyle" 
                className="w-full h-auto relative z-10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Layout */}
      <section className="py-24 bg-white">
        <div className="container-custom">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="md:col-span-2 relative h-96 overflow-hidden group">
               <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg" alt="Editorial 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
               <div className="absolute bottom-6 left-6 text-white max-w-sm">
                 <h3 className="font-bodoni text-2xl mb-2">Bold & Beautiful</h3>
                 <p className="text-sm opacity-90">Embracing the confident spirit of modern femininity.</p>
               </div>
             </div>
             <div className="relative h-96 overflow-hidden group">
                <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/c3ceacc30eeaf5f305c82ddc510a344c.jpg" alt="Editorial 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
             </div>
             <div className="relative h-96 overflow-hidden group">
                <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/34eeab873a1b1244140cc32c606d8f08.jpg" alt="Editorial 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
             </div>
             <div className="md:col-span-2 relative h-96 overflow-hidden group">
                <img src="https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/1989c654ac56c1074e18513909cdd3b7.jpg" alt="Editorial 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-transparent" />
                <div className="absolute bottom-6 right-6 text-white text-right max-w-sm">
                 <h3 className="font-bodoni text-2xl mb-2">Unisex Appeal</h3>
                 <p className="text-sm opacity-90">Breaking boundaries with pieces designed for everyone.</p>
               </div>
             </div>
           </div>
        </div>
      </section>

      {/* The Vision */}
      <section className="py-24 bg-cece-black text-white">
        <div className="container-custom text-center max-w-4xl mx-auto">
          <span className="text-cece-deep-aqua uppercase tracking-widest text-sm mb-4 block">Our Philosophy</span>
          <h2 className="font-bodoni text-4xl md:text-6xl mb-16">Luxury with Soul</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
               <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <span className="font-bodoni text-2xl text-cece-aqua">01</span>
               </div>
              <h3 className="font-bodoni text-2xl mb-2">Heritage</h3>
              <p className="text-white/60 font-light">Rooted in the rich artisanal traditions of Argentina, refined for the global stage.</p>
            </div>
            <div className="space-y-4">
               <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <span className="font-bodoni text-2xl text-cece-aqua">02</span>
               </div>
              <h3 className="font-bodoni text-2xl mb-2">Connection</h3>
              <p className="text-white/60 font-light">We believe in personal relationships. Direct access to our founder brings the boutique to you.</p>
            </div>
            <div className="space-y-4">
               <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <span className="font-bodoni text-2xl text-cece-aqua">03</span>
               </div>
              <h3 className="font-bodoni text-2xl mb-2">Quality</h3>
              <p className="text-white/60 font-light">Solid gold, genuine gemstones, and ethical sourcing are our non-negotiables.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Concierge CTA */}
      <section className="py-24 bg-white">
        <div className="container-custom">
           <div className="bg-cece-ivory/30 border border-cece-border p-12 md:p-20 text-center max-w-4xl mx-auto">
              <MessageCircle className="w-12 h-12 mx-auto text-cece-black mb-6" />
              <h2 className="font-bodoni text-4xl mb-6 text-cece-black">Personal Styling with Ceci</h2>
              <p className="text-xl text-cece-gray font-light mb-8 max-w-2xl mx-auto">
                "I love connecting with my clients. Whether you're searching for the perfect gift or building your dream jewelry stack, send me a message. Let's create something beautiful together."
              </p>
              <Button 
                onClick={() => window.open('https://wa.me/543058505535', '_blank')}
                className="bg-cece-black text-white hover:bg-cece-gray rounded-none px-10 py-7 text-lg"
              >
                Chat on WhatsApp
              </Button>
           </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
};

export default AboutPage;
