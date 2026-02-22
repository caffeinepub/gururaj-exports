import { useNavigate } from '@tanstack/react-router';
import { Award, Globe, Shield, Clock, Users, CheckCircle } from 'lucide-react';
import WhyChooseUs from '../components/WhyChooseUs';
import Certifications from '../components/Certifications';
import ContactInfo from '../components/ContactInfo';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-eggs.dim_1200x600.png"
            alt="Premium Table Eggs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">
            GURURAJ EXPORTS
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-light">
            Premium Table Egg Exporters - Delivering Quality, Freshness & Trust Worldwide
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate({ to: '/quote-request' })}
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
            >
              Request a Quote
            </button>
            <button
              onClick={() => navigate({ to: '/products' })}
              className="bg-primary-foreground text-primary px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-foreground/90 transition-all shadow-lg hover:shadow-xl"
            >
              View Products
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, label: 'Countries Served', value: '25+' },
              { icon: Users, label: 'Happy Clients', value: '500+' },
              { icon: Award, label: 'Years Experience', value: '15+' },
              { icon: CheckCircle, label: 'Quality Assured', value: '100%' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Certifications */}
      <Certifications />

      {/* Contact Info */}
      <ContactInfo />
    </div>
  );
}
