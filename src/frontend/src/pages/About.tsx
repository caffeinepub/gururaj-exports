import { Building2, Target, Eye, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Learn more about GURURAJ EXPORTS and our commitment to excellence in egg exports
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Building2 className="w-12 h-12 text-accent" />
              <h2 className="text-3xl font-bold">Our Story</h2>
            </div>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                Founded over 15 years ago, GURURAJ EXPORTS has grown from a small local supplier to one of the most
                trusted names in international egg exports. Our journey began with a simple mission: to deliver the
                freshest, highest-quality table eggs to customers around the world.
              </p>
              <p>
                Today, we serve over 500 satisfied clients across 25+ countries, maintaining our commitment to
                excellence at every step of the supply chain. From carefully selected farms to state-of-the-art
                processing facilities, we ensure that every egg meets the stringent international standards our
                customers expect.
              </p>
              <p>
                Our success is built on three pillars: unwavering quality standards, reliable logistics, and
                exceptional customer service. We understand that in the export business, trust is everything, and we
                work tirelessly to earn and maintain that trust with every shipment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Target className="w-10 h-10 text-accent" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground">
                To be the leading global supplier of premium table eggs, delivering uncompromising quality, freshness,
                and reliability to our international partners. We strive to exceed customer expectations through
                innovation, sustainable practices, and a commitment to food safety excellence.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Eye className="w-10 h-10 text-accent" />
                <h2 className="text-2xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground">
                To become the most trusted and preferred egg export partner worldwide, recognized for our quality
                standards, ethical practices, and customer-centric approach. We envision a future where GURURAJ EXPORTS
                is synonymous with excellence in the global egg trade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Award className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do at GURURAJ EXPORTS
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: 'Quality First',
                description:
                  'We never compromise on quality. Every egg is inspected and meets the highest international standards.',
              },
              {
                title: 'Integrity',
                description:
                  'Honesty and transparency in all our dealings. We build lasting relationships based on trust.',
              },
              {
                title: 'Customer Focus',
                description:
                  'Our customers are at the heart of everything we do. Their success is our success.',
              },
              {
                title: 'Innovation',
                description:
                  'Continuously improving our processes, packaging, and logistics to serve you better.',
              },
              {
                title: 'Sustainability',
                description:
                  'Committed to ethical sourcing and environmentally responsible practices throughout our supply chain.',
              },
              {
                title: 'Reliability',
                description:
                  'Consistent quality, on-time delivery, and dependable service you can count on.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-secondary rounded-xl p-6">
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
