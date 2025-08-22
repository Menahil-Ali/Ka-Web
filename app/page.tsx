import React from 'react';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import ClientLogoCarousel from '@/components/ClientLogoCarousel';
import { Button } from '@/components/ui/button';
import { Shield, Microscope, Award, Users, Building, ArrowRight } from 'lucide-react';
import Link from 'next/link';
// Import all client logos from the clients page
const clientLogos = [
  { name: "Shell", logo: "/clients/shell-logo.png" },
  { name: "P&G", logo: "/clients/pg-logo.jpeg" },
  { name: "Siemens", logo: "/clients/siemens-logo.png" },
  { name: "SSGC", logo: "/clients/sgc-logo.jpeg" },
  { name: "PPL", logo: "/clients/ppl.png" },
  { name: "PAE", logo: "/clients/pak arab engineer.png" },
  { name: "FFBL", logo: "/clients/" },
  { name: "Bureau Veritas", logo: "/clients/bureau-veritas-logo.jpg" },
  { name: "TUV SUD", logo: "/clients/tuv-sud-logo.jpeg" },
  { name: "Moody International", logo: "/clients/moody-international-logo.png" },
  { name: "Deltak", logo: "/clients/deltak-logo.png" },
  { name: "UCH Power", logo: "/clients/uch-power-logo.png" },
  { name: "National Refinery Limited", logo: "/clients/national-refinery-logo.png" },
  { name: "PPHC", logo: "/clients/" },
  { name: "Clough", logo: "/clients/clough-logo.png" },
  { name: "SGC", logo: "/clients/sgc-logo.jpeg" },
  { name: "IMS", logo: "/clients/ims-logo.png" },
  { name: "UGC", logo: "/clients/" },
  { name: "Gas Development Company Limited", logo: "/clients/" },
  { name: "Pakistan Oilfields Ltd", logo: "/clients/pakistan-oilfields-logo.png" },
  { name: "MPCL", logo: "/clients/mpcl-logo.png" },
  { name: "Petrosin", logo: "/clients/petrosin-logo.png" },
  { name: "NIMIR Chemicals", logo: "/clients/nimir-chemicals-logo.jpeg" },
  { name: "OK GAS", logo: "/clients/ok-gas-logo.png" }
];

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Precision Inspection Services for Industrial Excellence"
        description="Delivering industry-leading non-destructive testing (NDT) and inspection solutions to enhance safety, ensure compliance, and maximize reliability in critical operations."
        image="/Hero/hero-image.jpg"
        align="center"
      >
        <Button asChild size="lg" className="rounded-full px-6">
          <Link href="/Services">Explore Our Services</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-6 bg-black/50 backdrop-blur-sm border-white/20 hover:bg-black/60">
          <Link href="/contact">Contact Us</Link>
        </Button>
      </HeroSection>

      {/* Main Services Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 animate-slide-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Industrial Inspection Solutions</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We deliver precision testing and inspection services across all industrial sectors with cutting-edge technology and certified expertise.
            </p>
          </div>

          {/* Client Logo Carousel */}
          <div className="mb-16">
            <h2 className="text-3xl text-center font-bold mb-8">Our Clients</h2>
            <ClientLogoCarousel clients={clientLogos} rowCount={2} />
            <div className="flex justify-center mt-6">
              <Button asChild variant="outline" className="group">
                <Link href="/clients-projects/clients" className="flex items-center">
                  View All Clients
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Scope of Services"
              description="Comprehensive range of inspection and testing services customized for your specific industrial requirements."
              icon={<Shield className="w-6 h-6 text-primary" />}
            />
            <ServiceCard
              title="NDT Methods"
              description="Advanced non-destructive testing methods to identify defects without damaging the materials or components."
              icon={<Microscope className="w-6 h-6 text-primary" />}
            />
            <ServiceCard
              title="Certifications"
              description="Industry-recognized certifications ensuring our team meets the highest standards of expertise and knowledge."
              icon={<Award className="w-6 h-6 text-primary" />}
            />
            <ServiceCard
              title="Our Clients"
              description="Trusted by leading companies across oil & gas, manufacturing, aerospace, and power generation industries."
              icon={<Users className="w-6 h-6 text-primary" />}
            />
            <ServiceCard
              title="Our Projects"
              description="Explore our successful project portfolio demonstrating our expertise across diverse industrial applications."
              icon={<Building className="w-6 h-6 text-primary" />}
            />
            <ServiceCard
              title="Safety Policy"
              description="Rigorous safety protocols ensuring secure operations for both our team and your facilities during all inspections."
              icon={<Shield className="w-6 h-6 text-primary" />}
            />
          </div>

          <div className="flex justify-center mt-12">
            <Button asChild variant="outline" className="group">
              <Link href="/services" className="flex items-center">
                View All Services
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-primary mb-2">25+</div>
              <div className="text-foreground/70">Years Experience</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-foreground/70">Projects Completed</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-foreground/70">Certified Inspectors</div>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-foreground/70">Safety Compliance</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Ensure Your Infrastructure's Integrity?</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
            Partner with us for comprehensive inspection services that help you maintain operational excellence and regulatory compliance.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-6">
            <Link href="/contact">Request a Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
