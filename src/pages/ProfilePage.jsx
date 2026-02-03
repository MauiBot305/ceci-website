
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const ProfilePage = () => {
  const { currentUser, isAuthenticated, updateProfile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name, email });
    toast({
      title: 'Profile Updated',
      description: 'Your profile has been updated successfully.',
    });
  };

  return (
    <>
      <Helmet>
        <title>My Profile - CECE</title>
        <meta name="description" content="Manage your CECE account" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-bodoni text-4xl text-cece-black mb-8">My Profile</h1>

          <div className="bg-white p-8 rounded-lg shadow-sm space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-cece-black">Full Name</Label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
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
                />
              </div>

              <Button
                type="submit"
                className="bg-cece-deep-aqua hover:bg-cece-aqua text-white"
              >
                Save Changes
              </Button>
            </form>

            <div className="pt-8 border-t border-cece-border">
              <h3 className="font-bodoni text-xl text-cece-black mb-4">Account Settings</h3>
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => toast({ title: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀' })}
                >
                  Change Password
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => toast({ title: '🚧 This feature isn\'t implemented yet—but don\'t worry! You can request it in your next prompt! 🚀' })}
                >
                  Manage Addresses
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProfilePage;
