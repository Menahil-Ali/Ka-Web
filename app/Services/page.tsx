import React from 'react';
import HeroSection from '@/components/HeroSection';
import ServiceCard from '@/components/ServiceCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Microscope, 
  Scan, 
  Radio, 
  Waves, 
  Droplets, 
  Gauge
} from 'lucide-react';

const Services = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Our Industrial Inspection Services"
        subtitle="NDT SERVICES"
        description="We provide comprehensive non-destructive testing and inspection services to ensure the integrity and safety of your industrial assets."
        image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
      >
        <Button asChild size="lg" className="rounded-full px-6">
          <Link href="/scope-of-services">Scope of Services</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-6 bg-black/50 backdrop-blur-sm border-white/20 hover:bg-black/60">
          <Link href="/Services/NDTMethods">NDT Methods</Link>
        </Button>
      </HeroSection>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 animate-slide-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Testing & Inspection Capabilities</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We employ advanced non-destructive testing methods to evaluate the properties of materials, components, and structures without causing damage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Ultrasonic Testing"
              description="High-frequency sound waves to detect surface and subsurface flaws in materials with exceptional precision and detail."
              icon={<Waves className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
            <ServiceCard
              title="Radiographic Testing"
              description="Using X-rays or gamma rays to inspect the internal structure of materials and identify defects invisible to the naked eye."
              icon={<Radio className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
            <ServiceCard
              title="Magnetic Particle Testing"
              description="Detecting surface and near-surface discontinuities in ferromagnetic materials through magnetic field distortion."
              icon={<Gauge className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
            <ServiceCard
              title="Liquid Penetrant Testing"
              description="Identifying surface-breaking defects through the application of a penetrating liquid that seeps into cracks and flaws."
              icon={<Droplets className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
            <ServiceCard
              title="Visual Inspection"
              description="Expert visual assessment of components using specialized equipment to detect visible surface flaws and irregularities."
              icon={<Microscope className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
            <ServiceCard
              title="Infrared Thermography"
              description="Non-contact temperature measurement to identify anomalies in equipment operations and potential failure points."
              icon={<Scan className="w-6 h-6 text-primary" />}
              link="/Services/NDTMethods"
            />
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Industries We Serve</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Our inspection services are tailored to meet the specific requirements of various industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Oil & Gas</h3>
              <p className="text-foreground/70">
                Comprehensive inspection of pipelines, pressure vessels, storage tanks, and offshore platforms.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Power Generation</h3>
              <p className="text-foreground/70">
                Testing for nuclear, fossil fuel, and renewable energy facilities to ensure operational safety.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Aerospace</h3>
              <p className="text-foreground/70">
                Critical component inspection for aircraft and spacecraft to maintain highest safety standards.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Manufacturing</h3>
              <p className="text-foreground/70">
                Quality control and defect detection across manufacturing processes and finished products.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Chemical Processing</h3>
              <p className="text-foreground/70">
                Inspection of process equipment, reactors, and storage facilities for chemical integrity.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-2">Construction</h3>
              <p className="text-foreground/70">
                Structural integrity assessment of buildings, bridges, and infrastructure projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Specialized Inspection Services?</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
            Our team of certified professionals is ready to provide customized solutions for your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="rounded-full px-6">
              <Link href="/contact">Request a Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6 bg-transparent border-white hover:bg-white/10">
              <Link href="/services/scope">Learn About Our Scope</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
