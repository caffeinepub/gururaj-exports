import { Shield, Clock, Award, Truck, Users, Globe } from 'lucide-react';

export default function WhyChooseUs() {
  const advantages = [
    {
      icon: Shield,
      title: 'Quality Assurance',
      description:
        'Rigorous quality control at every stage ensures only the finest eggs reach your destination. ISO and HACCP certified facilities.',
    },
    {
      icon: Clock,
      title: 'Timely Delivery',
      description:
        'Reliable logistics network ensures on-time delivery worldwide. Temperature-controlled transportation maintains freshness.',
    },
    {
      icon: Award,
      title: 'International Standards',
      description:
        'Full compliance with global food safety regulations. FSSAI certified and meeting export requirements of 25+ countries.',
    },
    {
      icon: Truck,
      title: 'Cold Chain Excellence',
      description:
        'State-of-the-art cold chain infrastructure from farm to port. Continuous monitoring ensures optimal conditions.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description:
        '15+ years of export experience. Dedicated support team available to assist with all your requirements.',
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description:
        'Serving 25+ countries across continents. Established relationships with customs and logistics partners worldwide.',
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose GURURAJ EXPORTS?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner for premium egg exports with unmatched quality and service
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-border"
            >
              <advantage.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold mb-3">{advantage.title}</h3>
              <p className="text-muted-foreground">{advantage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
