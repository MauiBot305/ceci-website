
import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const TermsPage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - CECE</title>
        <meta name="description" content="CECE terms of service" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">Terms of Service</h1>

          <div className="bg-white p-8 rounded-lg shadow-sm space-y-6 text-cece-gray">
            <p>Last updated: February 3, 2026</p>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Acceptance of Terms</h2>
              <p>
                By accessing and using this website, you accept and agree to be bound by these Terms of Service.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Products and Services</h2>
              <p>
                All products are subject to availability. We reserve the right to discontinue any product
                at any time.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Pricing</h2>
              <p>
                All prices are in USD and are subject to change without notice. We strive to display
                accurate pricing information.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Limitation of Liability</h2>
              <p>
                CECE shall not be liable for any indirect, incidental, special, or consequential damages
                resulting from the use or inability to use our products or services.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Contact</h2>
              <p>
                For questions about these Terms, contact us at hello@cece.com
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TermsPage;
