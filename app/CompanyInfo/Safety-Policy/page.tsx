import Image from 'next/image';
import { Metadata } from 'next';
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Your Page Title", 
  description: "Your page description"
};

// Your component here...
export default function SafetyPolicy() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Safety Policy</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <Card className="p-6 h-full">
            <h2 className="text-2xl font-semibold mb-4">Safety Commitment</h2>
            <p className="mb-4">
              We are committed to maintaining the highest standards of safety in all our operations. Our comprehensive safety policy ensures that all employees, clients, and the public are protected during our non-destructive testing procedures.
            </p>
            <p className="mb-4">
              All our technicians are thoroughly trained in safety protocols and are equipped with the necessary personal protective equipment (PPE) for each specific task and environment.
            </p>
            <p>
              We regularly conduct safety audits and inspections to identify potential hazards and implement corrective measures promptly, ensuring a safe working environment for everyone involved.
            </p>
          </Card>
        </div>
        <div>
  <Card className="overflow-hidden">
  <Image
    src="/Safety.webp"
    alt="NDT technicians with safety equipment conducting an inspection"
    width={474.92}
    height={500}
    className="object-cover"
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  />
</Card>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Risk Assessment</h3>
          <p>
            Prior to each project, we conduct thorough risk assessments to identify potential hazards and implement appropriate control measures. This ensures that all work is carried out safely and efficiently.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Training & Certification</h3>
          <p>
            All our technicians undergo regular safety training and maintain current certifications in their respective fields. We ensure that our team is knowledgeable about the latest safety standards and protocols.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Equipment Safety</h3>
          <p>
            We maintain and regularly inspect all our equipment to ensure it meets safety standards. Our technicians are trained to use equipment properly and safely, following manufacturer guidelines and industry best practices.
          </p>
        </Card>
      </div>
      
      <Card className="p-6 mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our Safety Guidelines</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>All personnel must wear appropriate PPE at all times when on site</li>
          <li>Regular safety briefings are conducted before commencing work</li>
          <li>Strict adherence to site-specific safety protocols and procedures</li>
          <li>Immediate reporting of any safety concerns or incidents</li>
          <li>Zero tolerance for safety violations</li>
          <li>Compliance with all relevant health and safety regulations</li>
          <li>Regular safety drills and emergency response training</li>
          <li>Proper handling and storage of equipment and materials</li>
        </ul>
      </Card>
      
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-4">Safety is Our Priority</h2>
        <p className="max-w-3xl mx-auto">
          We believe that every accident is preventable. Through proper training, equipment, and procedures, we strive to maintain an incident-free workplace. Our commitment to safety is not just a policy—it's a core value that guides everything we do.
        </p>
      </div>
    </div>
  );
}
