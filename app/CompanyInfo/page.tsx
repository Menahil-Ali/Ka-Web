
import React from 'react';
import HeroSection from '@/components/HeroSection';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle, Award, Shield, Clock, Users, BarChart, FileCode } from 'lucide-react';

const CompanyInfo = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="About Our Company"
        subtitle="COMPANY PROFILE"
        description="We are a leading provider of industrial non-destructive testing and inspection services, committed to ensuring the safety, reliability, and compliance of your critical assets."
        image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
      >
       <Button asChild size="lg" className="rounded-full px-6">
  <Link href="/CompanyInfo/Certifications">Our Certifications</Link>
</Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-6 bg-black/50 backdrop-blur-sm border-white/20 hover:bg-black/60">
          <Link href="/CompanyInfo/SafetyPolicy">Safety Policy</Link>
        </Button>
      </HeroSection>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-3xl font-bold mb-6">Our Company Story</h2>
              <p className="text-lg text-foreground/70 mb-6">
                Founded in 1995, NDTInspect has grown from a small team of certified inspectors to become a leading provider of comprehensive industrial inspection services across North America.
              </p>
              <p className="text-lg text-foreground/70 mb-6">
                Our mission is to deliver the highest quality testing and inspection services that ensure the integrity, safety, and regulatory compliance of our clients' critical infrastructure and assets.
              </p>
              <p className="text-lg text-foreground/70">
                With a team of over 50 certified professionals and state-of-the-art equipment, we have the expertise and capability to handle projects of any size and complexity in various industrial sectors.
              </p>
            </div>
            <div className="bg-accent rounded-lg p-8">
              <h3 className="text-2xl font-semibold mb-6">Our Core Values</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg">Safety First</h4>
                    <p className="text-foreground/70">We prioritize the safety of our team and our clients' personnel in all operations.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg">Technical Excellence</h4>
                    <p className="text-foreground/70">We maintain the highest standards of technical proficiency and continuous learning.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg">Integrity</h4>
                    <p className="text-foreground/70">We conduct our business with honesty, transparency, and strong ethical principles.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg">Client Satisfaction</h4>
                    <p className="text-foreground/70">We are dedicated to exceeding our clients' expectations in every project.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose NDTInspect?</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We combine technical expertise, industry experience, and customer-focused service to deliver exceptional value.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <Award className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Certified Expertise</h3>
              <p className="text-foreground/70">
                Our inspectors hold industry-recognized certifications and undergo regular training to stay current with the latest technologies and methods.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <Clock className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Rapid Response</h3>
              <p className="text-foreground/70">
                We understand that downtime is costly. Our teams are mobilized quickly to minimize disruption to your operations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <Shield className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Comprehensive Compliance</h3>
              <p className="text-foreground/70">
                We ensure all inspections meet or exceed industry standards and regulatory requirements for your peace of mind.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <BarChart className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Advanced Technology</h3>
              <p className="text-foreground/70">
                We invest in cutting-edge inspection equipment to provide the most accurate and detailed results possible.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <Users className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Experienced Team</h3>
              <p className="text-foreground/70">
                With decades of combined experience, our team has encountered and solved virtually every inspection challenge.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <CheckCircle className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Customized Solutions</h3>
              <p className="text-foreground/70">
                We tailor our inspection approach to your specific industry, equipment, and regulatory requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Info Links */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Learn More About NDTInspect</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Explore our company information to understand our qualifications, standards, and commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/CompanyInfo/Certifications" className="group">
              <div className="p-8 bg-accent rounded-lg h-full transition-colors group-hover:bg-accent/70">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  Certifications & Qualifications
                  <Award className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="text-foreground/70">
                  Learn about our industry certifications, accreditations, and the qualifications of our inspection team.
                </p>
              </div>
            </Link>
            <Link href="/CompanyInfo/SafetyPolicy" className="group">
              <div className="p-8 bg-accent rounded-lg h-full transition-colors group-hover:bg-accent/70">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  Safety Policy
                  <Shield className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="text-foreground/70">
                  Review our comprehensive safety protocols that protect our team and yours during inspection activities.
                </p>
              </div>
            </Link>
            <Link href="/CompanyInfo/QualityPolicy" className="group">
              <div className="p-8 bg-accent rounded-lg h-full transition-colors group-hover:bg-accent/70">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  Quality Policy
                  <CheckCircle className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="text-foreground/70">
                  Explore our quality management system that ensures the highest standards across all our services.
                </p>
              </div>
            </Link>
            <Link href="/CompanyInfo/CodesAndStandards" className="group">
              <div className="p-8 bg-accent rounded-lg h-full transition-colors group-hover:bg-accent/70">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  Codes & Standards
                  <FileCode className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="text-foreground/70">
                  View the industry codes and standards we follow to ensure compliance in all our testing and inspection services.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Work with NDTInspect?</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
            Contact our team today to discuss how our inspection services can help ensure the safety and reliability of your industrial assets.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-6">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CompanyInfo;
