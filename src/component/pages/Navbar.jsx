import { useState, useEffect, useRef } from 'react';
import { Menu, X, User} from 'lucide-react';
import gsap from 'gsap';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  
  const navbarRef = useRef(null);
  const logoRef = useRef(null);
  const ctaRef = useRef(null);
  const linkRefs = useRef({});

  // Navigation links
  const navLinks = [
    { title: 'Home', path: '#home', id: 'home' },
    { title: 'About', path: '#about', id: 'about' },
    { title: 'Products', path: '#products', id: 'products' },
    { title: 'Contact', path: '#contact', id: 'contact' }
  ];

  // Initialize GSAP animations
  useEffect(() => {
    // Initial navbar appearance
    const navbar = navbarRef.current;
    if (navbar) {
      gsap.fromTo(navbar, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      );
    }
    
    // Animate links on hover
    Object.values(linkRefs.current).forEach(link => {
      if (link) {
        const hoverTimeline = gsap.timeline({ paused: true });
        hoverTimeline.to(link, {
          y: -4,
          duration: 0.2,
          ease: 'power1.out'
        });
        
        link.addEventListener('mouseenter', () => hoverTimeline.play());
        link.addEventListener('mouseleave', () => hoverTimeline.reverse());
      }
    });
  }, []);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      // Detect which section is in view for active link
      const sections = document.querySelectorAll('section[id]');
      let currentSection = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.scrollY + window.innerHeight;
        
        // Special handling for contact section (footer)
        if (section.id === 'contact') {
          if (scrollPosition >= document.documentElement.scrollHeight - 100) {
            currentSection = 'contact';
          }
        } else if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
          currentSection = section.getAttribute('id');
        }
      });
      
      if (currentSection !== '') {
        setActiveLink(currentSection);
      }
      
      // Apply scroll effect to navbar
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    
    // Animate mobile menu
    if (!isMenuOpen) {
      gsap.fromTo('.mobile-menu', 
        { opacity: 0, x: '100%' },
        { opacity: 1, x: '0%', duration: 0.5, ease: 'power3.out' }
      );
      
      gsap.fromTo('.mobile-menu-item',
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out', delay: 0.2 }
      );
    } else {
      gsap.to('.mobile-menu', {
        opacity: 0,
        x: '100%',
        duration: 0.3,
        ease: 'power2.in'
      });
    }
  };

  // Handle link click
  const handleLinkClick = (id) => {
    setActiveLink(id);
    
    // Handle smooth scrolling
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    
    // Close mobile menu if open
    if (isMenuOpen) {
      setTimeout(() => {
        setIsMenuOpen(false);
      }, 300);
    }
  };

  return (
    <>
      {/* Main Navbar */}
      <nav 
        ref={navbarRef}
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled ? 'py-2' : 'py-4'
        }`}
        style={{ 
          background: isScrolled 
            ? 'linear-gradient(135deg, #FFF, #F5F5F5)' 
            : 'linear-gradient(135deg, #FEF3C7, #FFF)'
        }}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Left side - Logo and primary navigation */}
            <div className="flex items-center gap-16">
              {/* Logo */}
              <a 
                ref={logoRef}
                href="#home" 
                className="flex items-center"
                onClick={() => handleLinkClick('home')}
              >
                <div className="relative">
                    <img
                      src="/images/mrbeast.png"
                      alt="MrBeast Logo"
                      className="w-50 h-10 object-contain relative z-10"
                    />
                </div>
              </a>
              
              {/* Desktop primary links */}
              <div className="hidden lg:flex items-center space-x-1">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    ref={el => linkRefs.current[link.id] = el}
                    href={link.path}
                    className={`relative px-4 py-2 rounded-full transition-all duration-200 ${
                      activeLink === link.id 
                        ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-orange-700 font-medium' 
                        : 'text-gray-700 hover:bg-orange-50'
                    }`}
                    onClick={() => handleLinkClick(link.id)}
                  >
                    {link.title}
                    {activeLink === link.id && (
                      <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full"></span>
                    )}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Right side - Actions */}
            <div className="flex items-center gap-3">
              {/* Search button */}
              
              {/* CTA Button */}
              <a
                ref={ctaRef}
                href="#login"
                className="hidden md:flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-medium transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                <User size={16} />
                <span>Account</span>
              </a>

              {/* Mobile menu toggle */}
              <button
                onClick={toggleMenu}
                className="lg:hidden relative z-50 p-2 rounded-full bg-white border border-amber-200 shadow-sm"
              >
                {isMenuOpen ? <X size={22} className="text-orange-600" /> : <Menu size={22} className="text-amber-600" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-amber-200 to-transparent"></div>
      </nav>

      {/* Mobile Navigation Overlay */}
      <div 
        className={`fixed inset-0 bg-black/30 backdrop-blur-sm lg:hidden transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 z-40' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleMenu}
      ></div>
      
      {/* Mobile Navigation Drawer */}
      <div 
        className={`lg:hidden fixed top-0 right-0 w-full max-w-xs h-screen mobile-menu transition-transform duration-500 ease-in-out z-50 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full bg-white rounded-l-3xl shadow-2xl p-6 flex flex-col">
          {/* Mobile menu header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">

              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                BurgerCraft
              </span>
            </div>
            <button 
              onClick={toggleMenu}
              className="p-2 rounded-full bg-orange-50 text-orange-600"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Mobile menu links */}
          <div className="space-y-1 mt-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.path}
                className={`mobile-menu-item block px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeLink === link.id 
                    ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-orange-700 font-medium' 
                    : 'text-gray-700 hover:bg-orange-50'
                }`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.title}
              </a>
            ))}
          </div>
          
          {/* Mobile actions */}
          <div className="mt-auto pt-6 space-y-4">
            <a
              href="#login"
              className="mobile-menu-item flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-medium"
            >
              <User size={18} />
              <span>Login / Signup</span>
            </a>
          </div>
          
          {/* Footer */}
          <div className="mt-8 pt-4 border-t border-gray-100 text-sm text-gray-500 text-center">
            <p>© 2023 BurgerCraft</p>
            <p className="mt-1">All rights reserved</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar; 