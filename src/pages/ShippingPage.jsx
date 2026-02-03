
import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const ShippingPage = () => {
  return (
    <>
      <Helmet>
        <title>Shipping Information - CECE</title>
        <meta name="description" content="Learn about our shipping options and delivery times" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">Shipping Information</h1>

          <div className="bg-white p-8 rounded-lg shadow-sm space-y-8">
            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Shipping Options</h2>
              <div className="space-y-4 text-cece-gray">
                <div>
                  <h3 className="font-medium text-cece-black mb-2">USA Standard Shipping</h3>
                  <p>Free on orders over $50, otherwise $5.99</p>
                  <p className="text-sm">Delivery in 5-7 business days</p>
                </div>
                <div>
                  <h3 className="font-medium text-cece-black mb-2">Miami Beach Local Delivery</h3>
                  <p>$15.99 flat rate</p>
                  <p className="text-sm">Delivery in 1-2 business days</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Processing Time</h2>
              <p className="text-cece-gray">
                Orders are processed within 1-2 business days. You will receive a shipping confirmation email
                with tracking information once your order ships.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Order Tracking</h2>
              <p className="text-cece-gray">
                Once your order ships, you'll receive a tracking number via email. You can also track your order
                by logging into your account.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ShippingPage;
