import { Package, Truck, Shield, Award } from 'lucide-react';

export default function Products() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Premium quality table eggs exported worldwide with the highest standards of freshness and safety
          </p>
        </div>
      </section>

      {/* Main Product Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="/assets/generated/product-table-eggs.dim_800x600.png"
                alt="Premium Table Eggs"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Premium Table Eggs</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our premium table eggs are sourced from carefully selected farms that maintain the highest standards
                of hygiene and animal welfare. Each egg is meticulously inspected to ensure superior quality,
                freshness, and nutritional value.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Quality Assured</h3>
                    <p className="text-sm text-muted-foreground">
                      Every batch undergoes rigorous quality control and meets international food safety standards
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Package className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Export-Grade Packaging</h3>
                    <p className="text-sm text-muted-foreground">
                      Specially designed packaging ensures eggs remain fresh and intact during international transit
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Truck className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Temperature Controlled</h3>
                    <p className="text-sm text-muted-foreground">
                      Cold chain logistics maintain optimal freshness from farm to destination
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Certified Excellence</h3>
                    <p className="text-sm text-muted-foreground">
                      ISO, HACCP, and FSSAI certified facilities ensure compliance with global standards
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Specifications */}
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-8 text-center">Product Specifications</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="font-semibold mb-3">Size Options</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Small (43-53g)</li>
                  <li>Medium (53-63g)</li>
                  <li>Large (63-73g)</li>
                  <li>Extra Large (73g+)</li>
                </ul>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-3">Packaging</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>30-egg trays</li>
                  <li>360-egg cartons</li>
                  <li>Custom packaging available</li>
                  <li>Export-grade materials</li>
                </ul>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-3">Shelf Life</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Fresh: 4-5 weeks</li>
                  <li>Refrigerated: 6-8 weeks</li>
                  <li>Optimal storage: 2-8°C</li>
                  <li>Humidity: 70-80%</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
