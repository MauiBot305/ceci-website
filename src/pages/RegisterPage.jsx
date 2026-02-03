
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(email, password, name);
      toast({
        title: 'Welcome to CECE!',
        description: 'Your account has been created successfully.',
      });
      navigate('/');
    } catch (error) {
      toast({
        title: 'Registration failed',
        description: 'Please try again.',
        variant: 'destructive',
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Create Account - CECE</title>
        <meta name="description" content="Create your CECE account" />
      </Helmet>

      <Navigation />

      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow-sm">
          <div className="text-center">
            <h1 className="font-bodoni text-4xl text-cece-black mb-2">Join CECE</h1>
            <p className="text-cece-gray">Create your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-cece-black">Full Name</Label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                placeholder="Jane Doe"
                required
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-cece-black">Email Address</Label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-cece-black">Password</Label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-cece-deep-aqua hover:bg-cece-aqua text-white py-3"
            >
              Create Account
            </Button>
          </form>

          <div className="text-center space-y-2">
            <p className="text-sm text-cece-gray">
              Already have an account?{' '}
              <Link to="/login" className="text-cece-deep-aqua hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default RegisterPage;
