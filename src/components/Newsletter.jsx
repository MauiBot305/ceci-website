
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    toast({
      title: "Welcome to CECE!",
      description: "You've been subscribed to our newsletter.",
    });
    setEmail('');
  };

  return (
    <div className="bg-gradient-to-r from-cece-aqua to-cece-deep-aqua py-16">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="font-bodoni text-3xl md:text-4xl text-white">
            Stay in the Loop
          </h2>
          <p className="text-white/90 text-lg">
            Subscribe to receive exclusive offers, new arrivals, and beach-inspired inspiration.
          </p>
          
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg bg-white text-cece-black placeholder:text-cece-gray focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <Button
              type="submit"
              className="bg-cece-black hover:bg-cece-gray text-white px-8"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
