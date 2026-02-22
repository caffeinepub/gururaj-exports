import { useState } from 'react';
import { useActor } from '../hooks/useActor';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Loader2, Mail } from 'lucide-react';
import type { Location, ContactPerson, ProductQuantity } from '../backend';

export default function QuoteRequest() {
  const { actor } = useActor();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: '',
    streetAddress: '',
    city: '',
    country: '',
    preferredContactMethod: 'email',
    additionalRequirements: '',
  });

  const submitInquiryMutation = useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Backend not initialized');

      const location: Location = {
        streetAddress: formData.streetAddress,
        city: formData.city,
        country: formData.country,
      };

      const contactPerson: ContactPerson = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      };

      const products: ProductQuantity[] = [
        {
          productId: 'table-eggs',
          quantity: BigInt(formData.quantity),
        },
      ];

      await actor.submitInquiry(
        location,
        products,
        contactPerson,
        formData.additionalRequirements,
        formData.preferredContactMethod
      );
    },
    onSuccess: () => {
      toast.success('Quote request submitted successfully! We will contact you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        quantity: '',
        streetAddress: '',
        city: '',
        country: '',
        preferredContactMethod: 'email',
        additionalRequirements: '',
      });
    },
    onError: (error) => {
      toast.error(`Failed to submit quote request: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all contact information');
      return;
    }

    if (!formData.quantity || parseInt(formData.quantity) <= 0) {
      toast.error('Please enter a valid quantity');
      return;
    }

    if (!formData.streetAddress || !formData.city || !formData.country) {
      toast.error('Please fill in complete delivery address');
      return;
    }

    submitInquiryMutation.mutate();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Request a Quote</h1>
          <p className="text-lg max-w-2xl mx-auto opacity-90">
            Fill out the form below and our team will get back to you with a competitive quote
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <form onSubmit={handleSubmit} className="bg-card rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
            {/* Contact Information */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium mb-2">
                    Phone Number <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="+1 234 567 8900"
                  />
                </div>
                <div>
                  <label htmlFor="preferredContactMethod" className="block text-sm font-medium mb-2">
                    Preferred Contact Method
                  </label>
                  <select
                    id="preferredContactMethod"
                    name="preferredContactMethod"
                    value={formData.preferredContactMethod}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="email">Email</option>
                    <option value="phone">Phone</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Product Details</h2>
              <div>
                <label htmlFor="quantity" className="block text-sm font-medium mb-2">
                  Quantity (in cartons) <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="e.g., 100"
                />
                <p className="text-sm text-muted-foreground mt-2">1 carton = 360 eggs (30-egg trays)</p>
              </div>
            </div>

            {/* Delivery Location */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Delivery Location</h2>
              <div className="space-y-6">
                <div>
                  <label htmlFor="streetAddress" className="block text-sm font-medium mb-2">
                    Street Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    id="streetAddress"
                    name="streetAddress"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="123 Main Street"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium mb-2">
                      City <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="New York"
                    />
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium mb-2">
                      Country <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                      placeholder="United States"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Requirements */}
            <div>
              <label htmlFor="additionalRequirements" className="block text-sm font-medium mb-2">
                Additional Requirements (Optional)
              </label>
              <textarea
                id="additionalRequirements"
                name="additionalRequirements"
                value={formData.additionalRequirements}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Any special requirements or questions..."
              />
            </div>

            {/* Submit Button */}
            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={submitInquiryMutation.isPending}
                className="w-full md:w-auto bg-primary text-primary-foreground px-12 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitInquiryMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Quote Request'
                )}
              </button>
              
              {/* Contact Support */}
              <div className="text-center text-sm text-muted-foreground">
                <p>Need help? Contact us at{' '}
                  <a 
                    href="mailto:gururajXports@gmail.com" 
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <Mail className="w-4 h-4" />
                    gururajXports@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
