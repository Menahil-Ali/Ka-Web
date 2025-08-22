import { Metadata } from 'next';
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Your Page Title",
  description: "Your page description"
};

// Your component here...

export default function QualityPolicy() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Quality Policy</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <Card className="p-6 h-full">
            <h2 className="text-2xl font-semibold mb-4">Quality Commitment</h2>
            <p className="mb-4">
              Total NDE Services specializes in delivering high-quality solutions for the petrochemical, power, fertilizer, and heavy lifting equipment industries. We offer a comprehensive range of Non-Destructive Testing (NDT), Inspection, Expediting, and other quality-related services, ensuring compliance with industry standards and regulatory requirements.
            </p>
            <p className="mb-4">
              At Total NDE Services, we place a strong emphasis on expertise, experience, capability, reliability, and quality. We believe that maintaining the highest standards in all our services is crucial to achieving our corporate objectives and driving the sustained growth and success of our company.
            </p>
            <p>
              To fulfill this commitment, we have established a robust Quality Management System (QMS) that is strategically planned and integrated with our overall management framework. Our philosophy of continuous improvement ensures that our quality system evolves in alignment with our organizational goals while consistently meeting the needs and expectations of our clients.
            </p>
          </Card>
        </div>
        <div>
          <Card className="overflow-hidden h-full">
            <img 
              src="/Quality.jpeg" 
              alt="NDT quality testing equipment and inspection" 
              className="w-full h-full object-cover"
            />
          </Card>
        </div>
      </div>
      
      <Card className="p-6 mb-12">
        <h2 className="text-2xl font-semibold mb-4">Our Quality Approach</h2>
        <p className="mb-4">
          Achieving these quality objectives requires strong leadership and a unified commitment from all team members. We foster a work environment where quality is a shared responsibility, and we provide ongoing training to ensure that all employees fully understand and implement our quality policies.
        </p>
        <p>
          Through our dedication to excellence, Total NDE Services strives to build a reputation for delivering superior quality services while creating a rewarding and professional workplace for our employees.
        </p>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Industry Compliance</h3>
          <p>
            We maintain strict compliance with all industry standards and regulatory requirements, ensuring that our services meet or exceed the highest quality benchmarks.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Continuous Improvement</h3>
          <p>
            Our Quality Management System is regularly reviewed and updated to incorporate best practices and technological advancements in the field of NDT.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-3">Client Satisfaction</h3>
          <p>
            We measure our success by the satisfaction of our clients, constantly seeking feedback to improve our processes and service delivery.
          </p>
        </Card>
      </div>
    </div>
  );
}
