
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Instagram, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';

const ContactModal = ({ isOpen, onClose }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', request: '' });

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/543058505535', '_blank');
  };

  const handleInstagramClick = () => {
    window.open('https://instagram.com/the.goldensunbeam', '_blank');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending form to WhatsApp or backend
    const message = `Hi, I'm ${formData.name}. ${formData.request}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/543058505535?text=${encodedMessage}`, '_blank');
    
    toast({
      title: "Opening WhatsApp",
      description: "Redirecting you to chat with Ceci directly!",
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-cece-deep-aqua to-cece-aqua p-6 text-white relative">
              <button 
                onClick={onClose}
                className="absolute right-4 top-4 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <h2 className="font-bodoni text-3xl mb-2">Style Concierge</h2>
              <p className="text-white/90 text-sm">
                Connect directly with Ceci for personalized styling advice and custom orders.
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex justify-center gap-4">
                <Button 
                  onClick={handleWhatsAppClick}
                  className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button 
                  onClick={handleInstagramClick}
                  variant="outline"
                  className="flex-1 border-cece-gray text-cece-black hover:bg-cece-ivory"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  Instagram
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-cece-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-cece-gray">Or send a quick request</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name</Label>
                  <input
                    id="contact-name"
                    required
                    className="w-full px-3 py-2 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua/20"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-request">How can we help?</Label>
                  <textarea
                    id="contact-request"
                    required
                    className="w-full px-3 py-2 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua/20 min-h-[80px]"
                    placeholder="I'm looking for styling tips for..."
                    value={formData.request}
                    onChange={(e) => setFormData({...formData, request: e.target.value})}
                  />
                </div>
                <Button type="submit" className="w-full bg-cece-black hover:bg-cece-gray text-white">
                  <Send className="w-4 h-4 mr-2" />
                  Start Chat
                </Button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
