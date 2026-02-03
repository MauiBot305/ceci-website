
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import QuantitySelector from '@/components/QuantitySelector';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [couponCode, setCouponCode] = useState('');

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleApplyCoupon = () => {
    toast({
      title: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀',
    });
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart - CECE</title>
        <meta name="description" content="Review your cart" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <h1 className="font-bodoni text-4xl text-cece-black mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="bg-white p-12 rounded-lg shadow-sm text-center">
            <p className="text-lg text-cece-gray mb-4">Your cart is empty</p>
            <Button
              asChild
              className="bg-cece-deep-aqua hover:bg-cece-aqua text-white"
            >
              <Link to="/shop">Continue Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.variant.id}`}
                  className="bg-white p-6 rounded-lg shadow-sm flex gap-6"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.product.id}`}
                      className="font-bodoni text-xl text-cece-black hover:text-cece-deep-aqua"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-cece-gray mt-1">
                      {item.variant.color}
                      {item.variant.length && ` • ${item.variant.length}`}
                    </p>
                    <p className="text-lg font-medium text-cece-black mt-2">
                      ${item.product.price.toFixed(2)}
                    </p>

                    <div className="flex items-center gap-4 mt-4">
                      <QuantitySelector
                        quantity={item.quantity}
                        onDecrease={() =>
                          updateQuantity(item.product.id, item.variant.id, item.quantity - 1)
                        }
                        onIncrease={() =>
                          updateQuantity(item.product.id, item.variant.id, item.quantity + 1)
                        }
                      />
                      
                      <button
                        onClick={() => {
                          removeFromCart(item.product.id, item.variant.id);
                          toast({ title: 'Item removed from cart' });
                        }}
                        className="p-2 text-cece-gray hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-medium text-cece-black">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <h2 className="font-bodoni text-2xl text-cece-black mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-cece-gray">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-cece-gray">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-cece-gray">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="pt-4 border-t border-cece-border flex justify-between text-xl font-medium text-cece-black">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Coupon Code */}
                <div className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon code"
                      className="flex-1 px-4 py-2 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                    />
                    <Button
                      onClick={handleApplyCoupon}
                      variant="outline"
                      className="border-cece-border"
                    >
                      Apply
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-cece-deep-aqua hover:bg-cece-aqua text-white mb-3"
                >
                  Proceed to Checkout
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full border-cece-border"
                >
                  <Link to="/shop">Continue Shopping</Link>
                </Button>

                {subtotal < 50 && (
                  <p className="text-xs text-cece-gray mt-4 text-center">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping!
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default CartPage;
