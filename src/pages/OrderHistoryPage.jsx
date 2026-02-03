
import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const OrderHistoryPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  // Mock orders - in production, this would fetch from an API
  const orders = [];

  return (
    <>
      <Helmet>
        <title>Order History - CECE</title>
        <meta name="description" content="View your order history" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">Order History</h1>

          {orders.length === 0 ? (
            <div className="bg-white p-12 rounded-lg shadow-sm text-center">
              <p className="text-lg text-cece-gray mb-4">You haven't placed any orders yet</p>
              <button
                onClick={() => navigate('/shop')}
                className="text-cece-deep-aqua hover:underline"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-white p-6 rounded-lg shadow-sm">
                  {/* Order details would go here */}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default OrderHistoryPage;
