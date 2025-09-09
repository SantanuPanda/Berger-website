import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star } from 'lucide-react';
// No need to import the image, we'll use the public URL directly

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Create a ref to access the burger image globally
export const burgerImageRef = {current: null};

const Home = () => {
  const [visible, setVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const burgerRef = useRef(null);
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const headingRef = useRef(null);
  const ctaRef = useRef(null);
  const glowRef = useRef(null);
  const decorative1Ref = useRef(null);
  const decorative2Ref = useRef(null);

  // Array of burger images
  const burgerImages = [
    '/images/bg1.png',
    '/images/bg2.png',
    '/images/bg3.png',

  ];
  
  // Mouse movement effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;

      setMousePosition({ x, y });

      // Parallax effect for background elements
      if (decorative1Ref.current && decorative2Ref.current) {
        gsap.to(decorative1Ref.current, {
          x: x * 50,
          y: y * 50,
          rotation: x * 5,
          duration: 1,
          ease: "power2.out"
        });

        gsap.to(decorative2Ref.current, {
          x: x * -50,
          y: y * -50,
          rotation: x * -5,
          duration: 1,
          ease: "power2.out"
        });
      }

      // Glow effect following mouse
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: (x * window.innerWidth * 0.2) + "px",
          y: (y * window.innerHeight * 0.2) + "px",
          duration: 1,
          ease: "power2.out"
        });
      }

      // Burger subtle movement
      if (burgerRef.current) {
        gsap.to(burgerRef.current, {
          x: x * 20,
          y: y * 20,
          rotation: x * 3,
          duration: 1,
          ease: "power2.out"
        });
      }

      // Content parallax
      if (contentRef.current) {
        const elements = contentRef.current.children;
        Array.from(elements).forEach((el, index) => {
          gsap.to(el, {
            x: x * (10 + index * 5),
            y: y * (10 + index * 5),
            duration: 1,
            ease: "power2.out"
          });
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Image carousel animation with smooth transition
  useEffect(() => {
    let timeline;
    
    const animateImageTransition = () => {
      if (burgerRef.current) {
        // Create a timeline for smooth transition
        timeline = gsap.timeline({
          onComplete: () => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % burgerImages.length);
          }
        });

        // Right-side slide transition animation with no vertical movement
        timeline
          .to(burgerRef.current, {
            x: 100,
            scale: 0.9,
            opacity: 0,
            rotateY: 25,
            duration: 1.2,
            ease: "power3.inOut",
            clearProps: "y" // Ensure no y property persists
          })
          .set(burgerRef.current, {
            x: -300,
            scale: 0.8,
            rotateY: -25,
            y: -15 // Maintain consistent vertical position
          })
          .to(burgerRef.current, {
            x: 0,
            scale: 1,
            opacity: 1,
            rotateY: 0,
            duration: 1.5,
            ease: "power2.out",
            y: -15 // Keep vertical position consistent
          });

        // Add glow effect during transition
        const glow = document.querySelector('.burger-glow');
        if (glow) {
          timeline.to(glow, {
            opacity: 0.8,
            scale: 1.2,
            duration: 1,
          }, 0).to(glow, {
            opacity: 0.2,
            scale: 1,
            duration: 1,
          }, 1.2);
        }
      }
    };

    const interval = setInterval(animateImageTransition, 5000); // Changed to 5s for better viewing

    return () => {
      clearInterval(interval);
      if (timeline) timeline.kill();
    };
  }, []);

  // Initial animations
  useEffect(() => {
    setVisible(true);
    
    // GSAP animations
    const burgerImage = burgerRef.current;
    burgerImageRef.current = burgerImage; // Set global ref
    const section = sectionRef.current;
    const content = contentRef.current;
    const heading = headingRef.current;
    const cta = ctaRef.current;

    // Image transition animation
    if (burgerImage) {
      gsap.fromTo(burgerImage,
        { opacity: 0, scale: 0.95 },
        { 
          opacity: 1, 
          scale: 1,
          duration: 0.2,
          ease: "power2.out"
        }
      );
    }
    
    let floatingAnimation;
    let moveToAbout;
    let scrollTrigger;
    let homeScrollTrigger;
    
    if (burgerImage && section) {
      // Reveal animation for heading
      if (heading) {
        const chars = heading.querySelectorAll('.char');
        gsap.fromTo(chars, 
          { 
            opacity: 0,
            y: 0
          },
          {
            opacity: 1,
            y: 0,
            stagger: 0.03,
            duration: 0.8,
            ease: "power2.out",
            delay: 0.5
          }
        );
      }
      
      // Reveal animation for content blocks
      if (content) {
        const elements = content.querySelectorAll('.reveal-item');
        gsap.fromTo(elements,
          {
            opacity: 0,
            y: 0
          },
          {
            opacity: 1,
            y: 30,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
            delay: 0.7
          }
        );
      }
      
      // Right-side entrance animation for burger with fixed vertical position
      gsap.fromTo(burgerImage, 
        { 
          x: 300,
          y: -15,
          opacity: 0,
          rotate: -5,
          scale: 0.8,
          rotateY: 25
        }, 
        { 
          x: 0,
          y: -15,
          opacity: 1, 
          rotate: 0,
          scale: 1,
          rotateY: 0,
          duration: 1.2, 
          ease: "power2.out",
          delay: 0.3
        }
      );
      
      // Subtle hover animation without vertical movement
      floatingAnimation = gsap.to(burgerImage, {
        scale: 1.02,
        rotateY: 2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
      
      // CTA buttons animation
      if (cta) {
        const buttons = cta.querySelectorAll('a');
        gsap.fromTo(buttons,
          {
            opacity: 0,
            y: 20,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.15,
            duration: 0.8,
            ease: "back.out(1.5)",
            delay: 1.2
          }
        );
      }
      
      // Update scroll-based animation to move burger to About section
      // This will be paused by the ScrollTrigger below
      moveToAbout = gsap.timeline({paused: true});
      moveToAbout.to(burgerImage, {
        y: 400, 
        x: 0, // Center the burger horizontally
        rotate: 0,
        scale: 0.75, // Slightly smaller to fit nicely in the About container
        duration: 1
      });

      // Create ScrollTrigger for the transition
      scrollTrigger = ScrollTrigger.create({
        trigger: "#about",
        start: "top bottom", // Start when top of About section reaches bottom of viewport
        end: "top 20%", // End when top of About is 20% from top of viewport (adjusted for better positioning)
        scrub: 1, // Smooth scrubbing effect
        animation: moveToAbout,
        onEnter: () => {
          floatingAnimation.pause();
        },
        onLeaveBack: () => {
          floatingAnimation.play();
          // Return burger to original parent when scrolling back up
          const originalContainer = document.querySelector('.burger-original-container');
          const burgerImage = burgerImageRef.current;
          if (originalContainer && burgerImage) {
            // Move the burger back to its original container
            originalContainer.appendChild(burgerImage);
            
            // Reset styles for home position
            gsap.to(burgerImage, {
              position: "relative",
              maxHeight: "210%",
              maxWidth: "210%",
              y: -28,
              x: 0,
              scale: 1,
              rotate: 0,
              filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.25))",
              duration: 0.5
            });
          }
        },
      });
      
      // Add another trigger for the initial Home section
      homeScrollTrigger = ScrollTrigger.create({
        trigger: "#home",
        start: "top top",
        end: "bottom 20%",
        onEnter: () => {
          // When entering Home section, ensure burger is in Home container
          const burgerImage = burgerImageRef.current;
          const homeContainer = document.querySelector('.burger-original-container');
          
          if (burgerImage && homeContainer && !homeContainer.contains(burgerImage)) {
            homeContainer.appendChild(burgerImage);
            gsap.to(burgerImage, {
              position: "relative",
              maxHeight: "210%",
              maxWidth: "210%",
              y: -28,
              x: 0,
              scale: 1,
              rotate: 0,
              filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.25))",
              duration: 0.5
            });
          }
        }
      });
      
      // Subtle rotation on hover
      burgerImage.addEventListener('mouseenter', () => {
        gsap.to(burgerImage, {
          rotate: 5,
          scale: 1.05,
          filter: "drop-shadow(0 30px 30px rgba(0, 0, 0, 0.3))",
          duration: 0.5,
          ease: "power2.out"
        });
      });
      
      burgerImage.addEventListener('mouseleave', () => {
        gsap.to(burgerImage, {
          rotate: 0,
          scale: 1,
          filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.25))",
          duration: 0.5,
          ease: "power2.out"
        });
      });
    }
    
    // Cleanup function for unmounting
    return () => {
      if (scrollTrigger) scrollTrigger.kill();
      if (homeScrollTrigger) homeScrollTrigger.kill();
      if (moveToAbout) moveToAbout.kill();
      if (floatingAnimation) floatingAnimation.kill();
      gsap.killTweensOf(burgerImage);
    };
  }, []);
  
  // Split text helper for animations
  const SplitText = ({ children, className }) => {
    return (
      <span className={className} ref={headingRef}>
        {children.split('').map((char, i) => (
          <span key={i} className="char inline-block">
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    );
  };
  
  return (
    <section 
      ref={sectionRef}
      id="home" 
      className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 50%, #FFF 100%)"
      }}
    >
      {/* Decorative elements */}
      <div 
        ref={decorative1Ref}
        className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-b from-amber-200/20 to-transparent rounded-full blur-3xl transform translate-x-1/4 -translate-y-1/4"
      ></div>
      <div 
        ref={decorative2Ref}
        className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-orange-200/20 to-transparent rounded-full blur-3xl transform -translate-x-1/4 translate-y-1/4"
      ></div>
      
      {/* Interactive glow effect */}
      <div 
        ref={glowRef}
        className="absolute w-[40vw] h-[40vw] bg-gradient-to-r from-amber-500/5 via-orange-500/5 to-red-500/5 rounded-full blur-3xl pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, 
            rgba(251, 191, 36, 0.1) 0%,
            rgba(251, 146, 60, 0.07) 50%,
            rgba(251, 113, 133, 0.03) 100%)`,
          transform: `translate(${mousePosition.x * 100}px, ${mousePosition.y * 100}px)`
        }}
      ></div>
      
      {/* Particle background */}
      <ParticleBackground />
      
      {/* Hero content container */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          
          {/* Text content */}
          <div 
            ref={contentRef}
            className="lg:col-span-6 lg:col-start-2"
          >
            {/* Review badge */}
            <div 
              className="reveal-item inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-amber-800 rounded-full px-4 py-2 text-sm font-medium shadow-sm mb-6 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white/90"
              style={{
                transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`
              }}>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span>★ Rated 4.9 by over 2,000 food enthusiasts ★</span>
            </div>
            
            {/* Main heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                <span className="block bg-gradient-to-r from-amber-600 to-orange-600 text-transparent bg-clip-text">Unleash Your</span>
                <span className="block">Burger Cravings</span>
            </h1>
            
            {/* Subheading */}
            <h2 className="reveal-item text-2xl text-amber-600 font-semibold mb-4">
              Where Every Bite Tells a Story
            </h2>
            
            {/* Description */}
            <p className="reveal-item text-xl text-gray-700 mb-4 max-w-xl leading-relaxed">
              "Experience the art of burger-making where passion meets flavor in every layer."
            </p>
            
            {/* CTA buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#order" 
                className="group relative inline-flex items-center justify-center px-6 py-3 overflow-hidden bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <span className="relative flex items-center">
                  Satisfy Your Cravings
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              
              <a 
                href="#menu" 
                className="group relative inline-flex items-center justify-center px-6 py-3 overflow-hidden bg-white border-2 border-amber-200 text-gray-800 rounded-full font-medium shadow-md hover:shadow-lg transition-all duration-300 hover:border-amber-300 hover:bg-amber-50"
              >
                <span className="relative flex items-center">
                  Explore Menu
                  <span className="ml-2 text-amber-500 group-hover:text-amber-600">→</span>
                </span>
              </a>
            </div>
          </div>
          
          {/* Burger Image */}
          <div className="lg:col-span-5 lg:col-start-8 h-[450px] md:h-[600px] -mt-20 md:-mt-40">
            <div className="relative h-full w-full flex items-center justify-center burger-original-container perspective-1000 mt-20">
              {/* Enhanced glow effects */}
              <div className="burger-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-orange-500/10 to-red-500/5 blur-3xl rounded-full animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 via-orange-400/10 to-red-400/10 blur-2xl rounded-full"></div>
              </div>
              
              {/* Enhanced plate effect */}
              <div className="absolute bottom-10 w-[60%]">
                <div className="h-[25px] bg-gradient-to-r from-gray-300/30 via-gray-200/20 to-gray-300/30 blur-md rounded-full"></div>
                <div className="h-[15px] bg-gradient-to-r from-gray-300/10 via-gray-200/5 to-gray-300/10 blur-lg rounded-full transform -translate-y-2"></div>
              </div>
              
              {/* Particle effects */}
              <div className="absolute inset-0 overflow-hidden opacity-50">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-amber-400/30 rounded-full blur-sm"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animation: `float ${Math.random() * 3 + 2}s linear infinite`
                    }}
                  ></div>
                ))}
              </div>
              
              <img 
                key={currentImageIndex}
                ref={burgerRef}
                src={burgerImages[currentImageIndex]}
                alt="Delicious burger" 
                className="h-[600px] w-[600px] object-contain z-10 cursor-pointer transform-gpu"
                style={{ 
                  filter: "drop-shadow(0 20px 20px rgba(0, 0, 0, 0.25))",
                  transformOrigin: "center", 
                  position: "relative",
                  transform: "translateY(-15px)",
                  zIndex: "50",
                  willChange: "transform, opacity, filter",
                  backfaceVisibility: "hidden", // Prevent flickering
                  perspective: "1000px", // Enhance 3D transforms
                  WebkitFontSmoothing: "antialiased", // Smoother text/edges
                  WebkitTransformStyle: "preserve-3d" // Better 3D transforms
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Background particles component
const ParticleBackground = () => {
  const particlesRef = useRef([]);
  
  useEffect(() => {
    // Animate particles with GSAP
    particlesRef.current.forEach((particle) => {
      if (particle) {
        // Random initial positions
        gsap.set(particle, {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          scale: Math.random() * 0.5 + 0.5
        });
        
        // Animation
        gsap.to(particle, {
          x: `+=${Math.random() * 100 - 50}`,
          y: `+=${Math.random() * 100 - 50}`,
          rotation: Math.random() * 360,
          duration: Math.random() * 10 + 10,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }
    });
  }, []);
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          ref={el => particlesRef.current[i] = el}
          className="absolute rounded-full"
          style={{
            width: `${Math.random() * 8 + 4}px`,
            height: `${Math.random() * 8 + 4}px`,
            background: i % 2 === 0 ? '#F59E0B' : '#EA580C',
            opacity: Math.random() * 0.2 + 0.1
          }}
        />
      ))}
    </div>
  );
};

export default Home; 