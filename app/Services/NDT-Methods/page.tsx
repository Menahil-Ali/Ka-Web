import { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import NDTMethodCard from '@/components/NDTMethodCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Microscope, 
  Scan, 
  Radio, 
  Waves, 
  Droplets, 
  Gauge,
  FlaskConical
} from 'lucide-react';

export const metadata: Metadata = {
    title: "Your Page Title",
    description: "Your page description"
  };
const NDTMethods = () => {
  const ndtMethods = [
    {
      title: "Visual Testing",
      description: "Direct examination using specialized equipment to detect surface flaws and irregularities in materials and components. Enhanced with magnifying devices, boroscopes, and camera systems for comprehensive surface evaluation.Primary quality control method requiring good lighting, proper vision, and knowledge of defect recognition. Cost-effective technique identifying potential failure points and process-related problems before they become critical issues.",
      image: "/NDTMethods/visual-testing.jpeg"
    },
    {
      title: "Penetrant Testing",
      description: "Surface defect detection using fluorescent or visible dye penetrants applied via aerosol, spray, or bulk methods. Reveals surface-breaking cracks, porosity, and discontinuities in non-porous materials through capillary action. Employs water-based or solvent-based penetrant systems with developer application to draw out trapped penetrant from defects. Cost-effective method suitable for all non-magnetic materials including metals, plastics, and ceramics.",
      image: "/NDTMethods/liquid-penetrating.png"
    },
    {
      title: "Magnetic Particle Testing",
      description: "Non-destructive method detecting surface and near-surface defects in ferromagnetic materials like steel and iron. Uses magnetic flux distortion principles where defects cause flux leakage, revealed by applying fine iron particles.Employs various magnetization techniques including AC/HWDC current flow and permanent magnets with fluorescent or visible particle systems. Effective for surface-breaking flaws with limited subsurface detection capability depending on defect depth and orientation.",
      image: "/NDTMethods/magnetic-particle.jpg"
    },
    {
      title: "Radiographic Testing",
      description: "Advanced X-ray and gamma ray inspection using portable equipment with mobile darkrooms. Detects internal defects, porosity, cracks, and material inconsistencies invisible to surface methods. Utilizes Iridium-192 and Cobalt-60 radioactive isotopes along with constant potential X-ray machines to create detailed internal images on film.",
      image: "/NDTMethods/Radiography.png"
    },
    {
      title: "Ultrasonic Testing",
      description: "High-frequency sound wave inspection detecting internal flaws and measuring material thickness in welds, castings, and wrought products. Employs manual transducers with couplant or immersion techniques for comprehensive volumetric examination. Advanced techniques include mechanized scanning systems, time-of-flight diffraction, and corrosion monitoring capabilities. Provides precise flaw location, sizing, and depth measurement through pulse-echo analysis requiring skilled technician interpretation.",
      image: "/NDTMethods/ultrasonic-testing.jpeg"
    },
    {
      title: "Post Weld Heat Treatment",
      description: "Specialized thermal treatment process reducing residual stresses, tempering weld zones, and removing hydrogen from welded components. Performed using electrical resistance heating or high-velocity fuel burner systems for critical petrochemical applications. Essential for stress relaxation and metallurgical property enhancement in pressure vessels, pipelines, and structural welds. Ensures compliance with industry codes and extends component service life through controlled heating and cooling cycles.",
      image: "/NDTMethods/post-weld-heat.jpeg"
    },
    {
      title: "Leak Testing",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/leak-detector.jpeg"
    },
     {
      title: "Positive Material Identification",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Positive-Material-Identification.jpg"
    }, {
      title: "Plant Maintenance Inspection",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Plant-Maintenance-Inspection.jpeg"
    },
     {
      title: "Holiday Testing",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Holiday-Testing.jpeg"
    },
     {
      title: "Ultra sonic flaw detection testing",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Ultra-sonic-flaw-detection-testing.jpeg"
    },
     {
      title: "Ultra sonic thickness measurement",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Ultra-sonic-thickness-measurement.jpeg"
    },
     {
      title: "Painting & Coating Inspection",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Painting-&-Coating-Inspection.jpeg"
    },
     {
      title: "Dye Penetrate Testing",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/Dye-Penetrate Testing.jpeg"
    }, 
     {
      title: "coatings inspection",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/coatings-inspection.jpeg"
    },
     {
      title: "hardness-testing",
      description: "Methods designed to detect and locate leaks in pressure containment parts, vessels, and structures.",
      image: "/NDTMethods/hardness-testing.jpg"
    }

  ];

  return (
    <div className="flex flex-col min-h-screen">
     

      {/* Hero Section */}
      <HeroSection
        title="NDT Non-Destructive Testing Methods"
        subtitle="INSPECTION TECHNOLOGIES"
        description="Our comprehensive range of non-destructive testing methods allows us to identify defects and assess material integrity without causing damage to the components."
        image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
      >
        <Button asChild size="lg" className="rounded-full px-6">
          <Link href="/services">Our Services</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-6 bg-black/50 backdrop-blur-sm border-white/20 hover:bg-black/60">
          <Link href="/scope-of-services">Scope of Services</Link>
        </Button>
      </HeroSection>

      {/* Description Section - Added as per request */}
      <section className="py-10 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-lg text-foreground/70">
              Our comprehensive range of non-destructive testing methods allows us to identify defects and assess 
              material integrity without causing damage to the components.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive NDT Methods</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We employ a wide range of advanced techniques to evaluate the properties of materials, components, 
              and structures without causing damage or altering their functionality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ndtMethods.map((method, index) => (
              <NDTMethodCard
                key={index}
                title={method.title}
                description={method.description}
                image={method.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Benefits of Non-Destructive Testing</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Non-destructive testing offers numerous advantages that make it an essential part of quality control and 
              safety assurance across various industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <Scan className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Early Defect Detection</h3>
              <p className="text-foreground/70">
                Identify flaws and defects at early stages before they lead to critical failures or accidents.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <FlaskConical className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Cost Effectiveness</h3>
              <p className="text-foreground/70">
                Reduces maintenance costs by preventing unexpected failures and extending asset lifespan.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <Radio className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quality Assurance</h3>
              <p className="text-foreground/70">
                Ensures products and components meet required specifications and industry standards.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <Waves className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Safety Enhancement</h3>
              <p className="text-foreground/70">
                Improves workplace safety by identifying potential hazards before they cause harm.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <Gauge className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Regulatory Compliance</h3>
              <p className="text-foreground/70">
                Helps businesses comply with industry regulations and safety standards.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm flex flex-col items-center text-center">
              <Microscope className="w-12 h-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Non-Invasive Process</h3>
              <p className="text-foreground/70">
                Evaluates materials without causing damage, preserving the integrity of tested components.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NDTMethods;
