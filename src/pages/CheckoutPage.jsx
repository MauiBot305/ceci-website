
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const CheckoutPage = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    shippingMethod: 'standard',
    paymentMethod: 'stripe',
  });

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = getCartTotal();
  const shipping = formData.shippingMethod === 'standard' ? (subtotal > 50 ? 0 : 5.99) : 15.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    toast({
      title: 'Order Placed Successfully!',
      description: 'Thank you for your purchase. You will receive a confirmation email shortly.',
    });
    navigate('/orders');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Helmet>
        <title>Checkout - CECE</title>
        <meta name="description" content="Complete your purchase" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <h1 className="font-bodoni text-4xl text-cece-black mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-8">
              {/* Shipping Information */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="font-bodoni text-2xl text-cece-black mb-6">Shipping Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="text-cece-black">First Name</Label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-cece-black">Last Name</Label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="email" className="text-cece-black">Email</Label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="address" className="text-cece-black">Address</Label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      value={formData.address}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="city" className="text-cece-black">City</Label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="state" className="text-cece-black">State</Label>
                    <input
                      id="state"
                      name="state"
                      type="text"
                      value={formData.state}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="zip" className="text-cece-black">ZIP Code</Label>
                    <input
                      id="zip"
                      name="zip"
                      type="text"
                      value={formData.zip}
                      onChange={handleChange}
                      className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="font-bodoni text-2xl text-cece-black mb-6">Shipping Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-cece-border rounded-lg cursor-pointer hover:border-cece-aqua transition-colors">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="standard"
                      checked={formData.shippingMethod === 'standard'}
                      onChange={handleChange}
                      className="text-cece-deep-aqua"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-cece-black">USA Standard Shipping</p>
                      <p className="text-sm text-cece-gray">5-7 business days</p>
                    </div>
                    <span className="text-cece-black">{subtotal > 50 ? 'FREE' : '$5.99'}</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-cece-border rounded-lg cursor-pointer hover:border-cece-aqua transition-colors">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="express"
                      checked={formData.shippingMethod === 'express'}
                      onChange={handleChange}
                      className="text-cece-deep-aqua"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-cece-black">Miami Beach Local Delivery</p>
                      <p className="text-sm text-cece-gray">1-2 business days</p>
                    </div>
                    <span className="text-cece-black">$15.99</span>
                  </label>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h2 className="font-bodoni text-2xl text-cece-black mb-6">Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-cece-border rounded-lg cursor-pointer hover:border-cece-aqua transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="stripe"
                      checked={formData.paymentMethod === 'stripe'}
                      onChange={handleChange}
                      className="text-cece-deep-aqua"
                    />
                    <span className="text-cece-black">Credit Card (Stripe)</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-cece-border rounded-lg cursor-pointer hover:border-cece-aqua transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="apple"
                      checked={formData.paymentMethod === 'apple'}
                      onChange={handleChange}
                      className="text-cece-deep-aqua"
                    />
                    <span className="text-cece-black">Apple Pay</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-cece-border rounded-lg cursor-pointer hover:border-cece-aqua transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="google"
                      checked={formData.paymentMethod === 'google'}
                      onChange={handleChange}
                      className="text-cece-deep-aqua"
                    />
                    <span className="text-cece-black">Google Pay</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
                <h2 className="font-bodoni text-2xl text-cece-black mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={`${item.product.id}-${item.variant.id}`} className="flex gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-cece-black">{item.product.name}</p>
                        <p className="text-xs text-cece-gray">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm text-cece-black">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 pt-6 border-t border-cece-border">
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
                  <div className="pt-3 border-t border-cece-border flex justify-between text-xl font-medium text-cece-black">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-cece-deep-aqua hover:bg-cece-aqua text-white"
                >
                  Place Order
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </>
  );
};

export default CheckoutPage;
