import { Award, CheckCircle, Shield, FileCheck } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      icon: Award,
      title: 'ISO 9001:2015',
      description: 'Quality Management System certification ensuring consistent quality standards',
    },
    {
      icon: Shield,
      title: 'HACCP Certified',
      description: 'Hazard Analysis Critical Control Points for food safety management',
    },
    {
      icon: FileCheck,
      title: 'FSSAI Licensed',
      description: 'Food Safety and Standards Authority of India approval for export operations',
    },
    {
      icon: CheckCircle,
      title: 'Export Compliance',
      description: 'Full compliance with international export regulations and standards',
    },
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & Quality Standards</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our commitment to excellence is backed by internationally recognized certifications
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-card rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <cert.icon className="w-16 h-16 text-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-muted-foreground max-w-3xl mx-auto">
            All our facilities and processes are regularly audited to maintain the highest standards of food safety,
            quality, and hygiene. We are committed to continuous improvement and staying ahead of industry best
            practices.
          </p>
        </div>
      </div>
    </section>
  );
}
