// "use client";

// import { useRef, useEffect } from 'react';
// import Link from 'next/link';
// import NDTMethodCard from './NDTMethodCard';

// interface Client {
//   name: string;
//   logo: string;
// }

// interface ClientLogoCarouselProps {
//   clients: Client[];
//   rowCount?: number;
// }

// const ClientLogoCarousel: React.FC<ClientLogoCarouselProps> = ({ 
//   clients, 
//   rowCount = 1 
// }) => {
//   // Split clients into rows
//   const rowsOfClients = Array.from({ length: rowCount }, (_, rowIndex) => {
//     return clients.filter((_, index) => index % rowCount === rowIndex);
//   });

//   return (
//     <div className="w-full space-y-8">
//       {rowsOfClients.map((rowClients, rowIndex) => (
//         <CarouselRow 
//           key={`row-${rowIndex}`}
//           clients={rowClients}
//           // Alternate scroll direction for each row
//           direction={rowIndex % 2 === 0 ? 'left' : 'right'}
//         />
//       ))}
//     </div>
//   );
// };

// interface CarouselRowProps {
//   clients: Client[];
//   direction: 'left' | 'right';
// }

// const CarouselRow: React.FC<CarouselRowProps> = ({ clients, direction }) => {
//   const marqueeRef = useRef<HTMLDivElement>(null);
  
//   useEffect(() => {
//     const scrollElement = marqueeRef.current;
//     if (!scrollElement) return;
    
//     let animationId: number;
//     let position = 0;
//     const speed = direction === 'left' ? 0.5 : -0.5; // Positive for left, negative for right
    
//     // Calculate total width needed for seamless scrolling
//     const logoWidth = 240 + 24; // 240px width + 24px gap
//     const minLogosNeeded = Math.ceil(window.innerWidth / logoWidth) + 2;
//     const duplicateCount = Math.ceil(minLogosNeeded / clients.length);
//     const totalWidth = logoWidth * clients.length * duplicateCount;

//     const scroll = () => {
//       if (!scrollElement) return;
      
//       position += speed;
      
//       // Reset position when we've scrolled through one complete set
//       if (Math.abs(position) >= logoWidth * clients.length) {
//         position = 0;
//       }
      
//       scrollElement.style.transform = `translateX(${position}px)`;
//       animationId = requestAnimationFrame(scroll);
//     };

//     animationId = requestAnimationFrame(scroll);
    
//     return () => {
//       cancelAnimationFrame(animationId);
//     };
//   }, [clients, direction]);

//   // Calculate how many times we need to duplicate to fill the screen width seamlessly
//   const logoWidth = 240 + 24; // 240px width + 24px gap
//   const minLogosNeeded = Math.ceil((window.innerWidth || 1200) / logoWidth) + 4; // Add extra for seamless loop
//   const duplicateCount = Math.max(6, Math.ceil(minLogosNeeded / clients.length));
  
//   // Create enough duplicates to ensure seamless scrolling
//   const duplicatedClients = Array(duplicateCount).fill(clients).flat();

//   return (
//     <div className="relative w-full overflow-hidden">
//       <div 
//         ref={marqueeRef}
//         className="flex gap-6 py-4 will-change-transform"
//         style={{ minWidth: 'max-content' }}
//       >
//         {duplicatedClients.map((client, index) => (
//           <div 
//             key={`${client.name}-${index}`} 
//             className="logo-item flex-shrink-0 w-[240px] h-[120px]"
//           >
//             <Link href="/clients-projects/clients">
//               <NDTMethodCard
//                 title=""
//                 image={client.logo}
//                 className="h-full border shadow-sm hover:shadow-md"
//                 imageClassName="aspect-auto p-4 flex items-center justify-center h-full"
//               />
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ClientLogoCarousel;
"use client";
import { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import NDTMethodCard from './NDTMethodCard';

interface Client {
  name: string;
  logo: string;
}

interface ClientLogoCarouselProps {
  clients: Client[];
  rowCount?: number;
}

const ClientLogoCarousel: React.FC<ClientLogoCarouselProps> = ({
  clients,
  rowCount = 1
}) => {
  // Split clients into rows
  const rowsOfClients = Array.from({ length: rowCount }, (_, rowIndex) => {
    return clients.filter((_, index) => index % rowCount === rowIndex);
  });

  return (
    <div className="w-full space-y-8">
      {rowsOfClients.map((rowClients, rowIndex) => (
        <CarouselRow 
          key={`row-${rowIndex}`}
          clients={rowClients}
          // Alternate scroll direction for each row
          direction={rowIndex % 2 === 0 ? 'left' : 'right'}
        />
      ))}
    </div>
  );
};

interface CarouselRowProps {
  clients: Client[];
  direction: 'left' | 'right';
}

const CarouselRow: React.FC<CarouselRowProps> = ({ clients, direction }) => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isClient, setIsClient] = useState(false);
  
  // Handle client-side mounting
  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const scrollElement = marqueeRef.current;
    if (!scrollElement) return;

    let animationId: number;
    let position = 0;
    const speed = direction === 'left' ? 0.8 : -0.8; // Adjust speed as needed
    
    // Logo dimensions
    const logoWidth = 240 + 24; // 240px width + 24px gap
    const singleSetWidth = logoWidth * clients.length;

    const scroll = () => {
      if (!scrollElement) return;
      
      position += speed;
      
      // For left direction: reset when we've scrolled one complete set to the left
      if (direction === 'left' && position <= -singleSetWidth) {
        position = 0;
      }
      // For right direction: reset when we've scrolled one complete set to the right
      else if (direction === 'right' && position >= singleSetWidth) {
        position = 0;
      }
      
      scrollElement.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [clients, direction, isClient]);

  // Don't render on server to avoid hydration mismatch
  if (!isClient) {
    return (
      <div className="relative w-full overflow-hidden">
        <div className="flex gap-6 py-4">
          {clients.map((client, index) => (
            <div 
              key={`${client.name}-${index}`}
              className="logo-item flex-shrink-0 w-[240px] h-[120px]"
            >
              <Link href="/clients-projects/clients">
                <NDTMethodCard
                  title=""
                  image={client.logo}
                  className="h-full border shadow-sm hover:shadow-md"
                  imageClassName="aspect-auto p-4 flex items-center justify-center h-full"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Create duplicates for seamless infinite scroll
  // We need at least 2 complete sets to ensure smooth infinite scrolling
  const duplicateCount = 3; // Use 3 sets for extra smoothness
  const duplicatedClients = Array(duplicateCount).fill(clients).flat();

  return (
    <div className="relative w-full overflow-hidden">
      <div 
        ref={marqueeRef}
        className="flex gap-6 py-4 will-change-transform"
        style={{ 
          minWidth: 'max-content',
          // Start the right-scrolling row from the left edge
          transform: direction === 'right' ? 'translateX(0)' : undefined
        }}
      >
        {duplicatedClients.map((client, index) => (
          <div 
            key={`${client.name}-${index}`}
            className="logo-item flex-shrink-0 w-[240px] h-[120px]"
          >
            <Link href="/clients-projects/clients">
              <NDTMethodCard
                title=""
                image={client.logo}
                className="h-full border shadow-sm hover:shadow-md transition-shadow duration-200"
                imageClassName="aspect-auto p-4 flex items-center justify-center h-full"
              />
            </Link>
          </div>
        ))}
      </div>
      
      {/* Optional: Add fade effects on the edges */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent pointer-events-none z-10" />
    </div>
  );
};

export default ClientLogoCarousel;