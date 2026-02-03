
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Heart, Menu, X, Search, ChevronDown, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import ContactModal from './ContactModal';
import { categories } from '@/data/categories';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { getCartCount } = useCart();
  const { isAuthenticated, currentUser, logout } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const cartCount = getCartCount();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-md border-b border-cece-border sticky top-0 z-40 transition-all duration-300">
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="font-bodoni text-3xl font-medium tracking-tight text-cece-black hover:text-cece-deep-aqua transition-colors">
              CECE
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center text-sm uppercase tracking-wider text-cece-gray hover:text-cece-deep-aqua transition-colors outline-none">
                  Jewelry <ChevronDown className="ml-1 w-4 h-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white/95 backdrop-blur-lg border-cece-border">
                  <DropdownMenuItem onClick={() => navigate('/shop')}>
                    Shop All Jewelry
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {categories.map((cat) => (
                    <DropdownMenuItem key={cat.id} onClick={() => navigate(`/shop?category=${cat.slug}`)}>
                      {cat.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link
                to="/about"
                className="text-sm uppercase tracking-wider text-cece-gray hover:text-cece-deep-aqua transition-colors"
              >
                The Brand
              </Link>
              <Link
                to="/contact"
                className="text-sm uppercase tracking-wider text-cece-gray hover:text-cece-deep-aqua transition-colors"
              >
                Concierge
              </Link>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button 
                onClick={() => setIsContactOpen(true)}
                className="p-2 hover:bg-cece-ivory rounded-full transition-colors hidden md:flex items-center gap-2 text-cece-gray hover:text-[#25D366]"
                title="Styling Concierge"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-xs font-medium hidden lg:inline">Styling</span>
              </button>

              <button className="p-2 hover:bg-cece-ivory rounded-full transition-colors hidden md:block">
                <Search className="w-5 h-5 text-cece-gray" />
              </button>

              {/* Wishlist */}
              <Link to="/wishlist" className="p-2 hover:bg-cece-ivory rounded-full transition-colors relative">
                <Heart className="w-5 h-5 text-cece-gray" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-cece-pastel-pink text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className="p-2 hover:bg-cece-ivory rounded-full transition-colors relative">
                <ShoppingCart className="w-5 h-5 text-cece-gray" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-cece-deep-aqua text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 hover:bg-cece-ivory rounded-full transition-colors">
                    <User className="w-5 h-5 text-cece-gray" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white/95 backdrop-blur-lg">
                  {isAuthenticated ? (
                    <>
                      <div className="px-2 py-2 text-sm text-cece-gray">
                        <p className="font-medium text-cece-black">{currentUser?.name}</p>
                        <p className="text-xs">{currentUser?.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => navigate('/profile')}>
                        My Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/orders')}>
                        Order History
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/wishlist')}>
                        Wishlist
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        Logout
                      </DropdownMenuItem>
                    </>
                  ) : (
                    <>
                      <DropdownMenuItem onClick={() => navigate('/login')}>
                        Login
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/register')}>
                        Create Account
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 hover:bg-cece-ivory rounded-full transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-cece-gray" />
                ) : (
                  <Menu className="w-6 h-6 text-cece-gray" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-6 border-t border-cece-border animate-accordion-down">
              <div className="flex flex-col space-y-4">
                <div className="space-y-2">
                  <p className="text-xs uppercase text-cece-gray font-semibold px-2">Collections</p>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.slug}`}
                      className="block px-4 py-2 text-sm text-cece-black hover:bg-cece-ivory rounded-md"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
                <Link
                  to="/about"
                  className="text-sm uppercase tracking-wider text-cece-gray hover:text-cece-deep-aqua transition-colors px-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  The Brand
                </Link>
                <Link
                  to="/contact"
                  className="text-sm uppercase tracking-wider text-cece-gray hover:text-cece-deep-aqua transition-colors px-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Concierge
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsContactOpen(true);
                  }}
                  className="text-sm uppercase tracking-wider text-[#25D366] font-medium px-2 flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Styling
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Navigation;
