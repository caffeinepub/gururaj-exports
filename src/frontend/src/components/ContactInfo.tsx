import { Mail, Phone, MapPin } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';

export default function ContactInfo() {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Ready to start your order? Contact us today for a competitive quote
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          <div className="text-center">
            <Mail className="w-12 h-12 mx-auto mb-4 opacity-90" />
            <h3 className="font-semibold mb-2">Email Us</h3>
            <a href="mailto:gururajXports@gmail.com" className="opacity-90 hover:opacity-100 transition-opacity">
              gururajXports@gmail.com
            </a>
          </div>
          <div className="text-center">
            <Phone className="w-12 h-12 mx-auto mb-4 opacity-90" />
            <h3 className="font-semibold mb-2">Call Us</h3>
            <a href="tel:+919876543210" className="opacity-90 hover:opacity-100 transition-opacity">
              +91 98765 43210
            </a>
          </div>
          <div className="text-center">
            <MapPin className="w-12 h-12 mx-auto mb-4 opacity-90" />
            <h3 className="font-semibold mb-2">Visit Us</h3>
            <p className="opacity-90">Export House, Mumbai, India</p>
          </div>
        </div>
        <div className="text-center">
          <button
            onClick={() => navigate({ to: '/quote-request' })}
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
          >
            Request a Quote Now
          </button>
        </div>
      </div>
    </section>
  );
}
