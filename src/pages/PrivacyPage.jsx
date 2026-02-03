
import React from 'react';
import { Helmet } from 'react-helmet';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const PrivacyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - CECE</title>
        <meta name="description" content="CECE privacy policy" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">Privacy Policy</h1>

          <div className="bg-white p-8 rounded-lg shadow-sm space-y-6 text-cece-gray">
            <p>Last updated: February 3, 2026</p>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create an account,
                place an order, or contact us for support.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">How We Use Your Information</h2>
              <p>
                We use the information we collect to process orders, communicate with you, and improve
                our products and services.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Data Security</h2>
              <p>
                We implement appropriate security measures to protect your personal information from
                unauthorized access, alteration, or disclosure.
              </p>
            </section>

            <section>
              <h2 className="font-bodoni text-2xl text-cece-black mb-4">Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us at hello@cece.com
              </p>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPage;
