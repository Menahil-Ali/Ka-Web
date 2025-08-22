import { Metadata } from 'next';
import { Card, CardContent } from "@/components/ui/card";
import { FileCode, Check } from "lucide-react";

export const metadata: Metadata = {
    title: "Codes and Standards | NDT Services",
    description: "Total NDE Service follows all industry codes and standards for your inspection needs",
    keywords: "NDT, codes, standards, inspection, NDE services"
  };
  
export default function CodesAndStandards() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Codes and Standards</h1>
      
      <div className="max-w-4xl mx-auto">
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <FileCode className="h-6 w-6 text-primary" />
            Industry Standards We Follow
          </h2>
          <p className="mb-6">
            Total NDE can service all of your inspection needs using any of the following codes and standards:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>API 1104, 620, 650, and 653</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>ASME/ANSI - I, III, V, VIII, IX, XI, B31.1, B31.3</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>AWS D1.1 and D1.5</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>Mil-Std 410</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>Mil-Std 271</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>Mil-Std 278</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>Pressure Equipment Directive 97/23/EC</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                <span>SNT-TC-1A</span>
              </li>
            </ul>
          </div>
          <div className="mt-6">
            <p className="mb-4">
              NDT is often prescribed by codes and standards for the fabrication of components, safety-critical parts, and in-service equipment. Therefore, it is critical for all refinery, chemical plant, gas plant, and pipeline owners to have a thorough understanding and experience in the interdisciplinary field of NDT.
            </p>
            <p className="mb-4">
              In addition to the factors listed above, personnel should continuously develop knowledge about evolving technology and performing up-to-date procedures.
            </p>
            <p>
              Specific codes, standards, specifications, regulations, and recommended practices may depend on the country and industry performing NDT. We follow standards from organizations that develop and publish industrial codes, standards, and recommended practices for NDT methods relating to the oil and gas and chemical processing industries.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
