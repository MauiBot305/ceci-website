
import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';

const WishlistPage = () => {
  const { wishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <>
      <Helmet>
        <title>My Wishlist - CECE</title>
        <meta name="description" content="Your saved items" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="mb-8">
          <h1 className="font-bodoni text-4xl text-cece-black mb-2">My Wishlist</h1>
          <p className="text-lg text-cece-gray">
            {wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="bg-white p-12 rounded-lg shadow-sm text-center">
            <p className="text-lg text-cece-gray mb-4">Your wishlist is empty</p>
            <Button
              onClick={() => navigate('/shop')}
              className="bg-cece-deep-aqua hover:bg-cece-aqua text-white"
            >
              Discover Products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default WishlistPage;
