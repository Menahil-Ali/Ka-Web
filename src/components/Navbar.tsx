// "use client";
// import Image from 'next/image'; 
// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { ChevronDown, Menu, X } from 'lucide-react';
// import { cn } from '@/lib/utils';

// interface NavDropdownItem {
//   title: string;
//   path: string;
// }

// interface NavItem {
//   title: string;
//   path: string;
//   dropdown?: NavDropdownItem[];
// }

// const navItems: NavItem[] = [
//   { title: 'Home', path: '/' },
//   { 
//     title: 'Services', 
//     path: '#',  // ✅ No main page needed
//     dropdown: [
//       { title: 'NDT Methods', path: '/Services/NDT-Methods' }
//     ]
//   },
//   { title: 'Scope of Services', path: '/Scope-Of-Services' },
//   {
//     title: 'Company Info',
//     path: '#',  // ✅ No main page needed  
//     dropdown: [
//       { title: 'Certifications', path: '/Company-Info/Certifications' },
//       { title: 'Safety Policy', path: '/Company-Info/Safety-Policy' },
//       { title: 'Quality Policy', path: '/Company-Info/Quality-Policy' },
//       { title: 'Codes & Standards', path: '/Company-Info/Codes-Standards' }
//     ]
//   },
//   {
//     title: 'Clients & Projects',
//     path: '/clients-projects',  // ✅ Keep this since it works
//     dropdown: [
//       { title: 'Our Clients List', path: '/clients-projects/clients' },
//       { title: 'Our Projects List', path: '/clients-projects/projects' }
//     ]
//   }
// ];
// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState<string | null>(null);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const pathname = usePathname();

//   // Handle scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 20) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = () => setOpenDropdown(null);
//     document.addEventListener('click', handleClickOutside);
//     return () => document.removeEventListener('click', handleClickOutside);
//   }, []);

//   // Toggle dropdown
//   const handleDropdownToggle = (e: React.MouseEvent, title: string) => {
//     e.stopPropagation();
//     setOpenDropdown(openDropdown === title ? null : title);
//   };

//   // Check if route is active
//   const isActive = (path: string) => {
//     if (path === '/') return pathname === '/';
//     return pathname.startsWith(path);
//   };
  
//   return (
//     <header className={cn(
//       "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
//       scrolled ? "bg-white py-2 shadow-sm" : "bg-white py-4"
//     )}>
//       <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
//       <Link href="/" className="flex items-center gap-2">
//   <Image            
//     src="/Logo/company-logo.jpg"               
//     alt="Total NDT Services Company Logo"           
//     width={132}      
//     height={40}      
//     priority       
//     className="h-10"           
//   />         
// </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center gap-6">
//   {navItems.map(item => (
//     <div key={item.title} className="relative group">
//       {item.dropdown ? (
//         <>
//           <button
//             onClick={(e) => handleDropdownToggle(e, item.title)}
//             className={cn(
//               "flex items-center gap-1 font-medium",
//               isActive(item.path) ? "text-primary" : "hover:text-primary transition-colors"
//             )}
//           >
//             {item.title}
//             <ChevronDown className="h-4 w-4" />
//           </button>
//           <div className={cn(
//             "dropdown-content",
//             openDropdown === item.title ? "open" : "closed"
//           )}>
//             {item.dropdown.map(dropdownItem => (
//               <Link
//                 key={dropdownItem.path}
//                 href={dropdownItem.path}
//                 className="block px-4 py-2 hover:bg-secondary transition-colors"
//                 onClick={() => setOpenDropdown(null)}
//               >
//                 {dropdownItem.title}
//               </Link>
//             ))}
//           </div>
//         </>
//       ) : (
//         <Link
//           href={item.path}
//           className={cn(
//             "font-medium",
//             isActive(item.path) ? "text-primary" : "hover:text-primary transition-colors"
//           )}
//         >
//           {item.title}
//         </Link>
//       )}
//     </div>
//   ))}
// </nav>

//         {/* Mobile Menu Button */}
//         <button 
//           className="md:hidden flex items-center" 
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//         >
//           {mobileMenuOpen ? (
//             <X className="h-6 w-6" />
//           ) : (
//             <Menu className="h-6 w-6" />
//           )}
//         </button>
//       </div>

//       {/* Mobile Navigation */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-white shadow-md animate-fade-in py-4">
//           <nav className="container mx-auto px-4 flex flex-col gap-4">
//             {navItems.map(item => (
//               <div key={item.title} className="flex flex-col">
//                 {item.dropdown ? (
//                   <>
//                     <button
//                       onClick={(e) => handleDropdownToggle(e, item.title)}
//                       className={cn(
//                         "flex items-center justify-between py-2 font-medium",
//                         isActive(item.path) ? "text-primary" : ""
//                       )}
//                     >
//                       {item.title}
//                       <ChevronDown className={cn(
//                         "h-4 w-4 transition-transform",
//                         openDropdown === item.title ? "rotate-180" : ""
//                       )} />
//                     </button>
//                     {openDropdown === item.title && (
//                       <div className="pl-4 py-2 border-l border-border space-y-2">
//                         {item.dropdown.map(dropdownItem => (
//                           <Link
//                             key={dropdownItem.path}
//                             href={dropdownItem.path}
//                             className="block py-1 hover:text-primary transition-colors"
//                             onClick={() => setMobileMenuOpen(false)}
//                           >
//                             {dropdownItem.title}
//                           </Link>
//                         ))}
//                       </div>
//                     )}
//                   </>
//                 ) : (
//                   <Link
//                     href={item.path}
//                     className={cn(
//                       "py-2 font-medium",
//                       isActive(item.path) ? "text-primary" : ""
//                     )}
//                     onClick={() => setMobileMenuOpen(false)}
//                   >
//                     {item.title}
//                   </Link>
//                 )}
//               </div>
//             ))}
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }
"use client";
import Image from 'next/image'; 
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavDropdownItem {
  title: string;
  path: string;
}

interface NavItem {
  title: string;
  path: string;
  dropdown?: NavDropdownItem[];
}

const navItems: NavItem[] = [
  { title: 'Home', path: '/' },
  { 
    title: 'Services', 
    path: '#',  // No main page, dropdown only
    dropdown: [
      { title: 'NDT Methods', path: '/Services/NDT-Methods' }
    ]
  },
  { title: 'Scope of Services', path: '/Scope-Of-Services' },
  {
    title: 'Company Info',
    path: '#',  // No main page, dropdown only
    dropdown: [
      { title: 'Certifications', path: '/Company-Info/Certifications' },
      { title: 'Safety Policy', path: '/Company-Info/Safety-Policy' },
      { title: 'Quality Policy', path: '/Company-Info/Quality-Policy' },
      { title: 'Codes & Standards', path: '/Company-Info/Codes-Standards' }
    ]
  },
  {
    title: 'Clients & Projects',
    path: '/clients-projects',
    dropdown: [
      { title: 'Our Clients List', path: '/clients-projects/clients' },
      { title: 'Our Projects List', path: '/clients-projects/projects' }
    ]
  }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Fix hydration issue
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(null);
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Toggle dropdown
  const handleDropdownToggle = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    setOpenDropdown(openDropdown === title ? null : title);
  };

  // Handle button click
  const handleButtonClick = (e: React.MouseEvent, item: NavItem) => {
    e.preventDefault();
    if (item.path === '#') {
      // For dropdown-only items, just toggle dropdown
      handleDropdownToggle(e, item.title);
    } else {
      // For items with real paths, navigate
      window.location.href = item.path;
    }
  };

  // Check if route is active
  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    if (path === '#') return false;
    return pathname.startsWith(path);
  };

  // Don't render until mounted to avoid hydration issues
  if (!mounted) {
    return null;
  }
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      scrolled ? "bg-white py-2 shadow-sm" : "bg-white py-4"
    )}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image            
            src="/Logo/company-logo.jpg"               
            alt="Total NDT Services Company Logo"           
            width={132}      
            height={40}      
            priority       
            className="h-10"           
          />         
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map(item => (
            <div key={item.title} className="relative group">
              {item.dropdown ? (
                <>
                  <button
                    onClick={(e) => handleButtonClick(e, item)}
                    className={cn(
                      "flex items-center gap-1 font-medium",
                      isActive(item.path) ? "text-primary" : "hover:text-primary transition-colors"
                    )}
                  >
                    {item.title}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  {/* Only render dropdown when open */}
                  {openDropdown === item.title && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 py-2">
                      {item.dropdown.map(dropdownItem => (
                        <Link
                          key={dropdownItem.path}
                          href={dropdownItem.path}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 transition-colors"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {dropdownItem.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.path}
                  className={cn(
                    "font-medium",
                    isActive(item.path) ? "text-primary" : "hover:text-primary transition-colors"
                  )}
                >
                  {item.title}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden flex items-center" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md animate-fade-in py-4">
          <nav className="container mx-auto px-4 flex flex-col gap-4">
            {navItems.map(item => (
              <div key={item.title} className="flex flex-col">
                {item.dropdown ? (
                  <>
                    <button
                      onClick={(e) => handleButtonClick(e, item)}
                      className={cn(
                        "flex items-center justify-between py-2 font-medium text-left",
                        isActive(item.path) ? "text-primary" : ""
                      )}
                    >
                      {item.title}
                      <ChevronDown className={cn(
                        "h-4 w-4 transition-transform",
                        openDropdown === item.title ? "rotate-180" : ""
                      )} />
                    </button>
                    {openDropdown === item.title && (
                      <div className="pl-4 py-2 border-l border-border space-y-2">
                        {item.dropdown.map(dropdownItem => (
                          <Link
                            key={dropdownItem.path}
                            href={dropdownItem.path}
                            className="block py-1 hover:text-primary transition-colors"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {dropdownItem.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.path}
                    className={cn(
                      "py-2 font-medium",
                      isActive(item.path) ? "text-primary" : ""
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}