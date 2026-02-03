
import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const ReturnsPage = () => {
  return (
    <>
      <Helmet>
        <title>Returns & Exchanges - CECE</title>
        <meta name="description" content="Our returns and exchange policy" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">Returns & Exchanges</h1>

          <div className="bg-white p-8 rounded-lg shadow-sm space-y-8">
            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">30-Day Return Policy</h2>
              <p className="text-cece-gray mb-4">
                We want you to love your CECE accessories! If you're not completely satisfied, you can return
                unused items in their original condition within 30 days of delivery.
              </p>
              <ul className="list-disc list-inside space-y-2 text-cece-gray">
                <li>Items must be unused and in original packaging</li>
                <li>Original tags must be attached</li>
                <li>Proof of purchase required</li>
              </ul>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">How to Return</h2>
              <ol className="list-decimal list-inside space-y-2 text-cece-gray">
                <li>Contact us at hello@cece.com to initiate a return</li>
                <li>We'll provide you with a return shipping label</li>
                <li>Pack your items securely</li>
                <li>Drop off at your nearest shipping location</li>
                <li>Refund processed within 5-7 business days of receipt</li>
              </ol>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Exchanges</h2>
              <p className="text-cece-gray">
                We're happy to exchange items for a different size or color. Contact us to arrange an exchange.
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ReturnsPage;
