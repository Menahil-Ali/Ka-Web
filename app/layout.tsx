import '@/styles/global.css';
import type { Metadata } from 'next';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientProviders from "./clientproviders";

export const metadata: Metadata = {
  title: 'NDTInspect - Professional Industrial Inspection Services',
  description: 'Expert industrial inspection and testing services with precision and integrity since 1995.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientProviders>
          <Navbar />
          <div className="pt-16">
            {children}
          </div>
          <Footer />
        </ClientProviders>
      </body>
    </html>
  );
}