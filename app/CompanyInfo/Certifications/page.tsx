
// import React from 'react';
// import { Helmet } from "react-helmet";
// import { Card, CardContent } from "src/components/ui/card";
// import { Award } from "lucide-react";

// export default function Certifications() {
//   return (
//     <div className="container mx-auto px-4 py-12">
//       <Helmet>
//         <title>Certifications | NDT Services</title>
//       </Helmet>
      
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
//           <Award className="h-10 w-10 text-primary" />
//           Our Certifications
//         </h1>
//         <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
//           Total NDE Services holds the following industry certifications and licenses that demonstrate our commitment to quality and regulatory compliance.
//         </p>
//       </div>
      
//       <div className="max-w-6xl mx-auto space-y-8">
//         {/* PNRA License */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">PNRA License for Radiation Facility</h2>
//             <p className="text-foreground/70 mb-4">
//               License issued by Pakistan Nuclear Regulatory Authority for Industrial Radiography services.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/7b6eadb0-bdb0-453c-b304-8f50f278076e.png" 
//                 alt="PNRA License for Radiation Facility"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {/* EOBI Registration */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">EOBI Registration Certificate</h2>
//             <p className="text-foreground/70 mb-4">
//               Certificate of Registration under Employees' Old-Age Benefits Institution.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/2d83c781-cd02-4e65-a538-e2183750b8b1.png" 
//                 alt="EOBI Registration Certificate"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {/* PEC License */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">Pakistan Engineering Council License</h2>
//             <p className="text-foreground/70 mb-4">
//               License of Pakistani Constructor/Operator issued by Pakistan Engineering Council for construction and operation of engineering works.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/613e9a0a-8f90-4ac7-80bf-f44aa421cb6c.png" 
//                 alt="Pakistan Engineering Council License"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }

// app/certifications/page.tsx
// import { Card, CardContent } from "@/components/ui/card";
// import { Award } from "lucide-react";

// export const metadata = {
//   title: "Certifications | NDT Services",
//   description: "Total NDE Services holds industry certifications and licenses demonstrating our commitment to quality and regulatory compliance.",
//   openGraph: {
//     title: "Certifications | NDT Services",
//     description: "View our PNRA License, EOBI Registration, and PEC License certifications",
//     images: [
//       {
//         url: "/lovable-uploads/7b6eadb0-bdb0-453c-b304-8f50f278076e.png",
//         width: 1200,
//         height: 630,
//         alt: "PNRA License Certification",
//       },
//     ],
//   },
// };

// export default function Certifications() {
//   return (
//     <div className="container mx-auto px-4 py-12">
//       {/* Page Header */}
//       <div className="text-center mb-12">
//         <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
//           <Award className="h-10 w-10 text-primary" />
//           Our Certifications
//         </h1>
//         <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
//           Total NDE Services holds the following industry certifications and licenses that demonstrate our commitment to quality and regulatory compliance.
//         </p>
//       </div>
      
//       {/* Certifications Grid */}
//       <div className="max-w-6xl mx-auto space-y-8">
//         {/* PNRA License */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">PNRA License for Radiation Facility</h2>
//             <p className="text-foreground/70 mb-4">
//               License issued by Pakistan Nuclear Regulatory Authority for Industrial Radiography services.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/7b6eadb0-bdb0-453c-b304-8f50f278076e.png" 
//                 alt="PNRA License for Radiation Facility"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//                 width={800}
//                 height={600}
//                 loading="lazy"
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {/* EOBI Registration */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">EOBI Registration Certificate</h2>
//             <p className="text-foreground/70 mb-4">
//               Certificate of Registration under Employees' Old-Age Benefits Institution.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/2d83c781-cd02-4e65-a538-e2183750b8b1.png" 
//                 alt="EOBI Registration Certificate"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//                 width={800}
//                 height={600}
//                 loading="lazy"
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {/* PEC License */}
//         <Card className="p-6">
//           <CardContent className="p-0">
//             <h2 className="text-2xl font-semibold mb-4">Pakistan Engineering Council License</h2>
//             <p className="text-foreground/70 mb-4">
//               License of Pakistani Constructor/Operator issued by Pakistan Engineering Council for construction and operation of engineering works.
//             </p>
//             <div className="bg-gray-50 p-4 rounded-lg">
//               <img 
//                 src="/lovable-uploads/613e9a0a-8f90-4ac7-80bf-f44aa421cb6c.png" 
//                 alt="Pakistan Engineering Council License"
//                 className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
//                 width={800}
//                 height={600}
//                 loading="lazy"
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
// app/certifications/page.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Award } from "lucide-react";



export const metadata = {
  // metadataBase: new URL('https://yourdomain.com'), // Replace with your actual domain
  title: "Certifications | NDT Services",
  description: "Total NDE Services holds industry certifications and licenses demonstrating our commitment to quality and regulatory compliance.",
  openGraph: {
    title: "Certifications | NDT Services",
    description: "View our PNRA License, EOBI Registration, and PEC License certifications",
    images: [
      {
        url: "/certificate1_big.jpg", // Updated path
        width: 1200,
        height: 630,
        alt: "PNRA License Certification",
      },
    ],
  },
};

export default function Certifications() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Award className="h-10 w-10 text-primary" />
          Our Certifications
        </h1>
        <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
          Total NDE Services holds the following industry certifications and licenses that demonstrate our commitment to quality and regulatory compliance.
        </p>
      </div>
      
      {/* Certifications Grid */}
      <div className="max-w-6xl mx-auto space-y-8">
        {/* PNRA License */}
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="text-2xl font-semibold mb-4">PNRA License for Radiation Facility</h2>
            <p className="text-foreground/70 mb-4">
              License issued by Pakistan Nuclear Regulatory Authority for Industrial Radiography services.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <img 
                src="/Certificate/certificate1_big.jpg" // Updated path
                alt="PNRA License for Radiation Facility"
                className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
                width={800}
                height={600}
                loading="lazy"
              />
            </div>
          </CardContent>
        </Card>

        {/* EOBI Registration */}
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="text-2xl font-semibold mb-4">EOBI Registration Certificate</h2>
            <p className="text-foreground/70 mb-4">
              Certificate of Registration under Employees' Old-Age Benefits Institution.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <img 
                src="/Certificate/certificate2_big.jpg" // Updated path
                alt="EOBI Registration Certificate"
                className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
                width={800}
                height={600}
                loading="lazy"
              />
            </div>
          </CardContent>
        </Card>

        {/* PEC License */}
        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="text-2xl font-semibold mb-4">Pakistan Engineering Council License</h2>
            <p className="text-foreground/70 mb-4">
              License of Pakistani Constructor/Operator issued by Pakistan Engineering Council for construction and operation of engineering works.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <img 
                src="/Certificate/certificate3_big.jpg" // Updated path
                alt="Pakistan Engineering Council License"
                className="w-full max-w-2xl mx-auto rounded-lg shadow-sm"
                width={800}
                height={600}
                loading="lazy"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}