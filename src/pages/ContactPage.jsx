
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We\'ll get back to you soon.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - CECE</title>
        <meta name="description" content="Get in touch with CECE. We'd love to hear from you!" />
      </Helmet>

      <Navigation />

      <div className="container-custom py-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-bodoni text-4xl md:text-5xl text-cece-black mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-cece-gray">
              Have a question? We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <Mail className="w-8 h-8 mx-auto mb-4 text-cece-deep-aqua" />
              <h3 className="font-bodoni text-xl text-cece-black mb-2">Email Us</h3>
              <a href="mailto:hello@cece.com" className="text-cece-gray hover:text-cece-deep-aqua">
                hello@cece.com
              </a>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <MessageCircle className="w-8 h-8 mx-auto mb-4 text-cece-deep-aqua" />
              <h3 className="font-bodoni text-xl text-cece-black mb-2">WhatsApp</h3>
              <a href="https://wa.me/1234567890" className="text-cece-gray hover:text-cece-deep-aqua">
                Chat with us
              </a>
            </div>

            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <MapPin className="w-8 h-8 mx-auto mb-4 text-cece-deep-aqua" />
              <h3 className="font-bodoni text-xl text-cece-black mb-2">Visit Us</h3>
              <p className="text-cece-gray">Miami Beach, FL</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h2 className="font-bodoni text-2xl text-cece-black mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-cece-black">Name</Label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                    required
                  />
                </div>

                <div>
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

                <div>
                  <Label htmlFor="subject" className="text-cece-black">Subject</Label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-cece-black">Message</Label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="mt-2 w-full px-4 py-3 border border-cece-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cece-deep-aqua text-cece-black resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-cece-deep-aqua hover:bg-cece-aqua text-white"
                >
                  Send Message
                </Button>
              </form>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-bodoni text-2xl text-cece-black mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-cece-black mb-2">What are your shipping options?</h3>
                  <p className="text-cece-gray text-sm">
                    We offer free standard shipping on orders over $50 and express shipping options for faster delivery.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-cece-black mb-2">Do you ship internationally?</h3>
                  <p className="text-cece-gray text-sm">
                    Currently, we ship within the United States. International shipping is coming soon!
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-cece-black mb-2">What is your return policy?</h3>
                  <p className="text-cece-gray text-sm">
                    We offer a 30-day return policy for unused items in original condition. See our Returns page for details.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium text-cece-black mb-2">Are your products handmade?</h3>
                  <p className="text-cece-gray text-sm">
                    Yes! Each CECE accessory is handcrafted with care using premium materials.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ContactPage;
