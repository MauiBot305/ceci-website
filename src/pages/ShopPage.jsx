
import React, { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useSearchParams } from 'react-router-dom';
import { X, SlidersHorizontal, Sparkles } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import FilterPanel from '@/components/FilterPanel';
import SortDropdown from '@/components/SortDropdown';
import ProductCard from '@/components/ProductCard';
import { useFilters } from '@/context/FilterContext';
import { Button } from '@/components/ui/button';
import products from '@/data/products';
import { categories } from '@/data/categories';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, sortBy, clearFilters, hasActiveFilters, updateFilter, toggleArrayFilter } = useFilters();
  const [showFilters, setShowFilters] = useState(false);

  const categorySlug = searchParams.get('category');
  const metalParam = searchParams.get('metal');
  const styleParam = searchParams.get('style');

  // Initialize filters from URL
  useEffect(() => {
    // Reset first
    clearFilters();

    if (categorySlug) {
      const category = categories.find(c => c.slug === categorySlug);
      if (category) updateFilter('categories', [category.name]);
    }
    if (metalParam) updateFilter('colors', [metalParam]); // 'colors' context maps to metals
    if (styleParam) updateFilter('materials', [styleParam]); // 'materials' context maps to styles/materials

  }, [categorySlug, metalParam, styleParam]);

  const { displayProducts, isFallback } = useMemo(() => {
    let filtered = [...products];

    // Filter Logic
    if (filters.categories.length > 0) {
      filtered = filtered.filter((p) => filters.categories.includes(p.category));
    }
    
    // Metals (mapped to colors in context)
    if (filters.colors.length > 0) {
      filtered = filtered.filter((p) =>
        p.metal && filters.colors.includes(p.metal)
      );
    }

    // Styles & Materials (mapped to materials in context)
    if (filters.materials.length > 0) {
      filtered = filtered.filter((p) =>
        filters.materials.includes(p.style) ||
        p.materials.some(m => filters.materials.some(fm => m.includes(fm)))
      );
    }

    // Price
    filtered = filtered.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Sort Logic
    const sortFn = (a, b) => {
      switch (sortBy) {
        case 'new': return b.id - a.id;
        case 'best-sellers': return (b.reviews || 0) - (a.reviews || 0);
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        default: return b.rating - a.rating;
      }
    };
    
    filtered.sort(sortFn);

    // SMART FILTER LOGIC: Fallback if no results
    if (filtered.length === 0) {
      // Logic: Try to find products in same category OR same style, ignoring price/metal constraints
      let fallback = [];
      if (filters.categories.length > 0) {
         fallback = products.filter(p => filters.categories.includes(p.category));
      } else if (filters.materials.length > 0) {
         fallback = products.filter(p => filters.materials.includes(p.style));
      } else {
         // Generic fallback (Best sellers)
         fallback = products.filter(p => p.reviews > 50);
      }
      
      // Sort fallback items
      fallback.sort(sortFn);
      
      return { displayProducts: fallback.slice(0, 8), isFallback: true };
    }

    return { displayProducts: filtered, isFallback: false };
  }, [products, filters, sortBy]);

  const activeFilterCount = 
    filters.categories.length +
    filters.colors.length +
    filters.materials.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 3500 ? 1 : 0);
  
  const getBannerImage = () => {
    if (categorySlug === 'necklaces') return "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/148b8ccc782a6afafd0089f40802012c.jpg";
    if (categorySlug === 'rings') return "https://images.unsplash.com/photo-1605100804763-247f67b3557e";
    if (categorySlug === 'earrings') return "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a358db7b66e5265836ccb1be11fef25d.jpg";
    if (categorySlug === 'bracelets') return "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/a649cf1d99e7456f68caa979d0c65463.jpg";
    if (categorySlug === 'body-jewelry') return "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/7b1c182d85febea46c5afd53a2e34983.jpg";
    return "https://horizons-cdn.hostinger.com/4f00db28-fc2a-4247-99de-6dd624e557d2/c3ceacc30eeaf5f305c82ddc510a344c.jpg";
  }

  return (
    <>
      <Helmet>
        <title>Shop Luxury Jewelry - CECE</title>
        <meta
          name="description"
          content="Explore Ceci Esteva's curated collection of luxury necklaces, earrings, rings, and more."
        />
      </Helmet>

      <Navigation />

      <div className="bg-cece-ivory/30 min-h-screen">
        {/* Header Banner */}
        <div className="relative h-64 md:h-80 overflow-hidden mb-12">
           <img 
             src={getBannerImage()}
             alt="Collection Banner" 
             className="w-full h-full object-cover object-center animate-fade-in"
             loading="eager"
           />
           <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-center">
              <div className="container-custom">
                <h1 className="font-bodoni text-5xl md:text-7xl text-white mb-4 drop-shadow-lg">
                  {categorySlug ? categories.find(c => c.slug === categorySlug)?.name || 'Collection' : 'Fine Jewelry'}
                </h1>
                <p className="text-xl text-white/90 font-light max-w-2xl mx-auto drop-shadow-md">
                  {categorySlug 
                    ? categories.find(c => c.slug === categorySlug)?.description 
                    : "Handcrafted with precision, designed for the modern muse."}
                </p>
              </div>
           </div>
        </div>

        <div className="container-custom pb-24">
          {/* Mobile Tools */}
          <div className="lg:hidden mb-6 flex justify-between items-center sticky top-24 z-30 bg-white/95 backdrop-blur p-4 rounded-lg shadow-sm border border-cece-border">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="border-cece-border flex gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters {activeFilterCount > 0 && <span className="bg-cece-black text-white text-xs rounded-full px-2 py-0.5">{activeFilterCount}</span>}
            </Button>
            <SortDropdown />
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-12">
            {/* Desktop Filter Panel */}
            <aside className="hidden lg:block sticky top-28 h-fit">
              <FilterPanel />
            </aside>

            {/* Mobile Filter Modal */}
            {showFilters && (
              <div className="lg:hidden fixed inset-0 bg-black/50 z-50 animate-fade-in" onClick={() => setShowFilters(false)}>
                <div
                  className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-bodoni text-2xl">Filters</h2>
                    <button onClick={() => setShowFilters(false)}>
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  <FilterPanel />
                  <div className="mt-8 pt-4 border-t border-cece-border">
                    <Button onClick={() => setShowFilters(false)} className="w-full bg-cece-black text-white">
                      View {displayProducts.length} Results
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Products Grid */}
            <div>
              {/* Desktop Sort & Count */}
              <div className="hidden lg:flex justify-between items-center mb-6">
                <p className="text-cece-gray text-sm font-light">
                  {isFallback 
                    ? `We found ${displayProducts.length} items you might love` 
                    : `Showing ${displayProducts.length} masterpieces`
                  }
                </p>
                <SortDropdown />
              </div>

              {/* Active Tags */}
              {hasActiveFilters() && (
                <div className="mb-6 flex items-center gap-2 flex-wrap">
                  {filters.categories.map((cat) => (
                    <span key={cat} className="px-3 py-1 bg-cece-deep-aqua/10 text-cece-deep-aqua border border-cece-deep-aqua/20 text-sm rounded-full flex items-center gap-1">
                      {cat} <button onClick={() => toggleArrayFilter('categories', cat)} className="hover:text-cece-black"><X className="w-3 h-3"/></button>
                    </span>
                  ))}
                   {filters.colors.map((col) => (
                    <span key={col} className="px-3 py-1 bg-cece-black/5 text-cece-black border border-cece-black/10 text-sm rounded-full flex items-center gap-1">
                      {col} <button onClick={() => toggleArrayFilter('colors', col)} className="hover:text-cece-deep-aqua"><X className="w-3 h-3"/></button>
                    </span>
                  ))}
                  {filters.materials.map((mat) => (
                    <span key={mat} className="px-3 py-1 bg-cece-black/5 text-cece-black border border-cece-black/10 text-sm rounded-full flex items-center gap-1">
                      {mat} <button onClick={() => toggleArrayFilter('materials', mat)} className="hover:text-cece-deep-aqua"><X className="w-3 h-3"/></button>
                    </span>
                  ))}
                  <Button variant="link" onClick={clearFilters} className="text-cece-gray underline decoration-1 text-xs">
                    Clear All
                  </Button>
                </div>
              )}

              {/* Fallback Message */}
              {isFallback && (
                <div className="mb-8 p-6 bg-cece-ivory/40 rounded-xl border border-dashed border-cece-border flex items-center gap-4 animate-fade-in">
                  <div className="bg-white p-2 rounded-full shadow-sm">
                    <Sparkles className="w-5 h-5 text-cece-deep-aqua" />
                  </div>
                  <div>
                    <h3 className="font-bodoni text-lg text-cece-black">Curated Recommendations</h3>
                    <p className="text-sm text-cece-gray">We couldn't find exact matches for your specific combination, but we think you'll adore these similar styles.</p>
                  </div>
                </div>
              )}

              {/* Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                  {displayProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ShopPage;
