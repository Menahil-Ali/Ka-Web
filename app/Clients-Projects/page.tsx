"use client";

import HeroSection from '@/components/HeroSection';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building, CheckCircle, ArrowRight, Factory, Gauge, Cpu, TestTube } from 'lucide-react';
import ClientLogoCarousel from '@/components/ClientLogoCarousel';
import ProjectTabs from '@/components/ProjectTabs';

const ClientsProjects = () => {
  const pathname = usePathname();
  console.log(pathname);
  
  const isClientsPage = pathname.includes('/clients-projects/clients');
  const isProjectsPage = pathname.includes('/clients-projects/projects');
  
 const clients = [
  { 
    name: "Shell", 
    logo: "/clients/shell-logo.png",
    alt: "Shell Oil Company Client Logo"
  },
  { 
    name: "P&G", 
    logo: "/clients/pg-logo.jpeg",
    alt: "Procter & Gamble Client Logo"
  },
  { 
    name: "Siemens", 
    logo: "/clients/siemens-logo.png",
    alt: "Siemens Industrial Solutions Client Logo"
  },
  { 
    name: "SSGC", 
    logo: "/clients/ssgc-logo.png",
    alt: "Sui Southern Gas Company Client Logo"
  },
  { 
    name: "PPL", 
    logo: "/clients/ppl-logo.png",
    alt: "Pakistan Petroleum Limited Client Logo"
  },
  { 
    name: "PAE", 
    logo: "/clients/pae-logo.png",
    alt: "Pakistan Aeronautical Complex Client Logo"
  },
  { 
    name: "FFBL", 
    logo: "/clients/ffbl-logo.png",
    alt: "Fauji Fertilizer Bin Qasim Limited Client Logo"
  },
  { 
    name: "Bureau Veritas", 
    logo: "/clients/bureau-veritas-logo.jpg",
    alt: "Bureau Veritas Inspection Services Client Logo"
  },
  { 
    name: "TUV SUD", 
    logo: "/clients/tuv-sud-logo.jpeg",
    alt: "TÜV SÜD Certification Services Client Logo"
  },
  { 
    name: "Moody International", 
    logo: "/clients/moody-international-logo.png",
    alt: "Moody International Inspection Client Logo"
  },
  { 
    name: "Deltak", 
    logo: "/clients/deltak-logo.png",
    alt: "Deltak Engineering Services Client Logo"
  },
  { 
    name: "UCH Power", 
    logo: "/clients/uch-power-logo.png",
    alt: "UCH Power Generation Company Client Logo"
  },
  { 
    name: "National Refinery Limited", 
    logo: "/clients/national-refinery-logo.png",
    alt: "National Refinery Limited Client Logo"
  },
  { 
    name: "PPHC", 
    logo: "/clients/pphc-logo.png",
    alt: "Pakistan Petroleum Holding Company Client Logo"
  },
  { 
    name: "Clough", 
    logo: "/clients/clough-logo.png",
    alt: "Clough Engineering Services Client Logo"
  },
  { 
    name: "SGC", 
    logo: "/clients/sgc-logo.jpeg",
    alt: "SGC Engineering Company Client Logo"
  },
  { 
    name: "IMS", 
    logo: "/clients/ims-logo.png",
    alt: "IMS Industrial Management Services Client Logo"
  },
  { 
    name: "UGC", 
    logo: "/clients/ugc-logo.png",
    alt: "UGC Gas Company Client Logo"
  },
  { 
    name: "Gas Development Company Limited", 
    logo: "/clients/gas-development-logo.png",
    alt: "Gas Development Company Limited Client Logo"
  },
  { 
    name: "Pakistan Oilfields Ltd", 
    logo: "/clients/pakistan-oilfields-logo.png",
    alt: "Pakistan Oilfields Limited Client Logo"
  },
  { 
    name: "MPCL", 
    logo: "/clients/mpcl-logo.png",
    alt: "Mari Petroleum Company Limited Client Logo"
  },
  { 
    name: "Petrosin", 
    logo: "/clients/petrosin-logo.png",
    alt: "Petrosin Oil and Gas Company Client Logo"
  },
  { 
    name: "NIMIR Chemicals", 
    logo: "/clients/nimir-chemicals-logo.jpeg",
    alt: "NIMIR Chemicals Industrial Client Logo"
  },
  { 
    name: "OK GAS", 
    logo: "/clients/ok-gas-logo.png",
    alt: "OK Gas Company Client Logo"
  }
];

  const projectCategories = [
    {
      id: "power-plants",
      title: "Power Plants",
      icon: <Factory className="h-6 w-6" />,
      projects: [
        {
          title: "Attock Gen 160 MW Power Plant – ARL Attock",
          client: "ETIMAAD Engineering",
          description: "Comprehensive inspection and testing services for the 160 MW power generation facility.",
          image: "/lovable-uploads/1f51ab78-5366-4f7f-916f-78731c4ea608.png"
        },
        {
          title: "165 MW Korangi Gas Turbine Power Plant – KESC",
          client: "Petrocon",
          description: "Non-destructive testing of critical turbine components and pressure vessels.",
          image: "/lovable-uploads/63477e36-a323-457f-ab00-b769fedb01e3.png"
        },
        {
          title: "220 MW Power Plant at Head Balloki Bhai Phero – Orient",
          client: "ETIMAAD Engineering",
          description: "Inspection and certification of power generation equipment and systems.",
          image: "/lovable-uploads/6734a229-9ae0-4936-829f-6ed6f7a219b6.png"
        },
        {
          title: "200 MW HFO-based Combined Cycle Power Plant – Chunnian-Sahiwal",
          client: "Confidential",
          description: "Comprehensive testing and quality assurance services during construction and commissioning.",
          image: "/lovable-uploads/ff9449a2-54fb-4f82-9986-1e90538f71f3.png"
        }
      ]
    },
    {
      id: "pipelines",
      title: "Oil & Gas Pipelines",
      icon: <Gauge className="h-6 w-6" />,
      projects: [
        {
          title: "32 KM Pipeline at Tando Adam – Orient Petroleum Inc.",
          client: "AWS",
          description: "Pipeline integrity assessment using advanced NDT methods.",
          image: "/lovable-uploads/44f20f3c-106e-4d49-80a4-c9e108f207cb.png"
        },
        {
          title: "3 Km 28\"Ø Pipeline at BHIT Gas Facility – ENI Pakistan",
          client: "AWS & Company",
          description: "Weld inspection and material integrity testing for critical gas pipeline.",
          image: "/lovable-uploads/97dab685-ad59-430d-b009-41b1ab6b633c.png"
        },
        {
          title: "6\" DIA Tando Adam X-1 Pipeline – PPL-MARATHON",
          client: "Confidential",
          description: "Comprehensive inspection services ensuring pipeline safety and compliance.",
          image: "/lovable-uploads/4cd9093f-9ea1-496f-b71f-250c2abf22ab.png"
        },
        {
          title: "4 Km Pipeline at Salsabil Gas Plant – Rodho Dewan Petroleum Limited",
          client: "Confidential",
          description: "Non-destructive testing and quality assurance for pipeline installation.",
          image: "/lovable-uploads/7f0e9b50-190c-4598-9ac4-81a56ca20b38.png"
        },
        {
          title: "MANZALAI-3 WHSP Flow Line – Kohat MOL Phase-II Project",
          client: "Confidential",
          description: "Inspection services ensuring structural integrity and operational safety.",
          image: "/lovable-uploads/7bffe4ce-76ab-4074-af66-57c271ee6a39.png"
        }
      ]
    },
    {
      id: "gas-compression",
      title: "Gas Compression & Storage",
      icon: <Cpu className="h-6 w-6" />,
      projects: [
        {
          title: "18-Diameter Spherical LPG Storage Tanks Facility – PROGAS at Port Qasim Karachi",
          client: "CPFCC",
          description: "Comprehensive inspection and certification of storage facilities.",
          image: "/lovable-uploads/2e58944a-acf8-4f61-867d-7300ed72c3be.png"
        },
        {
          title: "Qadirpur Gas Compression Plant – OGDCL",
          client: "Petrosin Engineering",
          description: "NDT services for critical components in gas compression systems.",
          image: "/lovable-uploads/6bcc12db-94cb-49df-b38d-4c5c861674d7.png"
        },
        {
          title: "Bhit 8 Compressor at BHIT Gas Field – ENI Pakistan",
          client: "Siemens Pakistan",
          description: "Inspection and testing services for compressor installation and commissioning.",
          image: "/lovable-uploads/7a5f70f7-1472-4014-b4a3-12df2ff54b72.png"
        },
        {
          title: "Bhit 10 Compressor at BHIT Gas Field – ENI Pakistan",
          client: "Siemens Pakistan",
          description: "Quality assurance and NDT services for compressor systems.",
          image: "/lovable-uploads/b0399460-347d-48ee-aa33-dd23e2531331.png"
        },
        {
          title: "Bhit 11 Compressor at BHIT Gas Field – ENI Pakistan",
          client: "Siemens Pakistan",
          description: "Comprehensive testing ensuring operational integrity and safety compliance.",
          image: "/lovable-uploads/264d0ee5-481f-4394-b99a-3ac97bd27d7c.png"
        }
      ]
    },
    {
      id: "production-facilities",
      title: "Production Facilities",
      icon: <Factory className="h-6 w-6" />,
      projects: [
        {
          title: "Adam X-1 Hala Early Production Facility",
          client: "Confidential",
          description: "Inspection and certification services for early production facility setup.",
          image: "/lovable-uploads/1ea74981-e7b1-4298-9c3a-08d8d11ae745.png"
        },
        {
          title: "TIE-IN Assembly – Sadiq-2 & SadiqX-1 – Production Facility Block-22, Shikarpur-PEL",
          client: "Jaguar",
          description: "Comprehensive NDT services ensuring structural integrity and operational safety.",
          image: "/lovable-uploads/13838edc-5dac-4562-a845-ce6aa8600acd.png"
        }
      ]
    },
    {
      id: "pressure-vessels",
      title: "Pressure Vessels",
      icon: <TestTube className="h-6 w-6" />,
      projects: [
        {
          title: "Pressure Vessel for Orient Petroleum Inc.",
          client: "Petrosin Ravi Industries, Kala Shah Kaku",
          description: "Comprehensive inspection and certification of critical pressure vessel components.",
          image: "/lovable-uploads/f7d701b4-4c3c-422b-ad1a-7249752f0b63.png"
        },
        {
          title: "Pressure Vessel for British Petroleum",
          client: "Petrosin Ravi Industries, Kala Shah Kaku",
          description: "Non-destructive testing ensuring structural integrity and operational safety.",
          image: "/lovable-uploads/f7d701b4-4c3c-422b-ad1a-7249752f0b63.png"
        }
      ]
    }
  ];

  // If we're on the dedicated clients page, show the grid layout
  if (isClientsPage) {
    return (
      <div className="flex flex-col min-h-screen">
        <HeroSection
          title="Our Valuable Clients"
          subtitle="TRUSTED PARTNERS"
          description="We're proud to work with leading companies across multiple industries, providing them with reliable inspection services."
          image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {clients.map((client, index) => (
                <div key={index} className="p-4 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                  <div className="h-32 flex items-center justify-center p-4">
                    <img 
                      src={client.logo} 
                      alt={client.name} 
                      className="max-h-full max-w-full object-contain" 
                    />
                  </div>
                  <div className="text-center mt-3">
                    <h3 className="font-medium text-sm">{client.name}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // If we're on the projects page, show the project categories
  if (isProjectsPage) {
    return (
      <div className="flex flex-col min-h-screen">
        <HeroSection
          title="Our Project Portfolio"
          subtitle="SUCCESSFUL IMPLEMENTATIONS"
          description="Browse our extensive portfolio of successful projects across various sectors where we've delivered exceptional inspection and testing services."
          image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
        />
        
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <ProjectTabs categories={projectCategories} />
          </div>
        </section>
      </div>
    );
  }

  // Main page with carousel and projects preview
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <HeroSection
        title="Our Clients & Projects"
        subtitle="PORTFOLIO"
        description="Discover our extensive portfolio of clients and successful projects across various industrial sectors where we've delivered exceptional inspection services."
        image="/lovable-uploads/d6a4dfbe-360f-4df7-90f8-c950945811e1.png"
      >
        <Button asChild size="lg" className="rounded-full px-6">
          <Link href="/clients-projects/clients">Our Clients</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="rounded-full px-6 bg-black/50 backdrop-blur-sm border-white/20 hover:bg-black/60">
          <Link href="/clients-projects/projects">Our Projects</Link>
        </Button>
      </HeroSection>

      {/* Featured Clients Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16 animate-slide-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Trusted Clients</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We're proud to work with leading companies across multiple industries, providing them with reliable inspection services.
            </p>
          </div>

          <ClientLogoCarousel clients={clients} />

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="group">
              <Link href="/clients-projects/clients" className="flex items-center">
                View All Clients
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              Explore some of our successful projects where we've delivered exceptional inspection and testing services.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projectCategories[0].projects.slice(0, 2).map((project, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                <div className="flex items-start gap-4">
                  <Building className="w-10 h-10 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm text-primary mb-3">Client: {project.client}</p>
                    <p className="text-foreground/70">{project.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" className="group">
              <Link href="/clients-projects/projects" className="flex items-center">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Industry Experience */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Industry Experience</h2>
            <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
              We've successfully completed inspection projects across diverse industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Oil & Gas Refineries</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Petrochemical Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Power Generation Facilities</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Aerospace Manufacturing</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Offshore Platforms</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Chemical Processing Plants</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Construction Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Manufacturing Facilities</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary shrink-0" />
              <span>Pipeline Infrastructure</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Growing List of Satisfied Clients</h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
            Contact us today to discuss your inspection needs and find out how we can help ensure the integrity and safety of your industrial assets.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full px-6">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ClientsProjects;
