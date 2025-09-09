import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: false, amount: 0.1 });
  const controls = useAnimation();

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [isInView, controls]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };
  
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // In a real app, you would submit to an API
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };
  
  return (
        <footer id="contact" ref={footerRef} className="relative bg-gray-900 text-white overflow-hidden">
      {/* Interactive gradient background */}
      <div 
        className="absolute inset-0 opacity-40 transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x * 30}% ${50 + mousePosition.y * 30}%, 
            rgba(251, 191, 36, 0.3) 0%,
            rgba(251, 146, 60, 0.2) 20%,
            rgba(234, 88, 12, 0.1) 40%,
            rgba(0, 0, 0, 0) 60%
          )`,
          transform: `scale(${1 + Math.abs(mousePosition.x) * 0.1})`,
        }}
      />
      <div 
        className="absolute inset-0 opacity-30 transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(circle at ${45 - mousePosition.x * 25}% ${45 - mousePosition.y * 25}%, 
            rgba(245, 158, 11, 0.25) 0%,
            rgba(234, 88, 12, 0.15) 30%,
            rgba(194, 65, 12, 0.1) 50%,
            rgba(0, 0, 0, 0) 70%
          )`,
          transform: `scale(${1 + Math.abs(mousePosition.y) * 0.1})`,
        }}
      />
      
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-600"></div>
      
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251, 191, 36, 0.15) 0%, rgba(251, 146, 60, 0.1) 100%)',
            x: mousePosition.x * 60,
            y: mousePosition.y * 60 - 80,
            filter: 'blur(1px)',
            transition: 'all 0.3s ease-out'
          }}
          animate={{
            y: ['-80px', '-65px', '-80px'],
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.7, 0.5]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-40 right-10 w-40 h-40 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(234, 88, 12, 0.1) 100%)',
            x: mousePosition.x * -45,
            y: mousePosition.y * -45 + 40,
            filter: 'blur(1px)',
            transition: 'all 0.4s ease-out'
          }}
          animate={{
            y: ['40px', '20px', '40px'],
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 left-1/4 w-60 h-60 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251, 146, 60, 0.15) 0%, rgba(194, 65, 12, 0.1) 100%)',
            x: mousePosition.x * 30,
            y: mousePosition.y * 30 + 20,
            filter: 'blur(2px)',
            transition: 'all 0.5s ease-out'
          }}
          animate={{
            y: ['20px', '30px', '20px'],
            scale: [1, 1.12, 1],
            opacity: [0.4, 0.65, 0.4]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      
      {/* Main footer content */}
      <motion.div 
        className="relative z-10 container mx-auto px-6 pt-16 pb-8"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Logo and description */}
          <motion.div 
            className="lg:col-span-2"
            variants={itemVariants}
          >
            <div className="flex items-center mb-6 w-[15%] h-[29%]">
                <img src="/images/mrbeastlogoportrait.png" alt="BurgerCraft Logo" />
                <div className="ml-4">
                    <h2 className="text-2xl font-bold text-amber-600 whitespace-nowrap">MrBeast Burger</h2>
                </div>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Handcrafting the ultimate burger experience since 2010. Made with premium ingredients and a passion for flavor that you can taste in every bite.
            </p>
            
            {/* Social links */}
            <div className="flex space-x-4">
 {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => {
  let url = '#';

  if (social === 'facebook') url = 'https://www.facebook.com/mrbeastburger';
  if (social === 'twitter') url = 'https://x.com/MrBeastBurger';
  if (social === 'instagram') url = 'https://www.instagram.com/mrbeastburger/';
  if (social === 'youtube') url = 'https://www.youtube.com/@MrBeastBurgerOfficial';

  return (
    <motion.a
      key={social}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-300"
      whileHover={{ scale: 1.3, y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <SocialIcon type={social} />
    </motion.a>
  );
})}

            </div>
          </motion.div>
          
          {/* Quick links */}
          <motion.div 
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold mb-6 relative inline-block">
              Navigation
              <motion.span 
                className="absolute left-0 bottom-0 w-0 h-1 bg-amber-500 mb-[-6px]"
                animate={{ width: isInView ? '100%' : '0%' }}
                transition={{ duration: 1.0, delay: 0.5 }}
              ></motion.span>
            </h3>
            <ul className="space-y-3">
              {["Home", "About", "Products", "Contact"].map((item, index) => (
                <motion.li 
                  key={item}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a 
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    onClick={(e) => {
                      e.preventDefault();
                      const targetId = item.toLowerCase().replace(' ', '-');
                      const targetElement = document.getElementById(targetId);
                      if (targetElement && window.lenis) {
                        window.lenis.scrollTo(targetElement, {
                          offset: 0,
                          duration: 1.2,
                          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                        });
                      }
                    }}
                    className="text-gray-400 hover:text-amber-500 transition-colors flex items-center group cursor-pointer"
                  >
                    <motion.span 
                      className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                    ></motion.span>
                    {item}
                    <motion.span 
                      className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -5 }}
                      animate={{ x: 0 }}
                    >→</motion.span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Resources */}
          <motion.div 
            className="lg:col-span-1"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold mb-6 relative inline-block">
              Resources
              <motion.span 
                className="absolute left-0 bottom-0 w-0 h-1 bg-amber-500 mb-[-6px]"
                animate={{ width: isInView ? '100%' : '0%' }}
                transition={{ duration: 1.0, delay: 0.6 }}
              ></motion.span>
            </h3>
            <ul className="space-y-3">
              {["FAQ", "Privacy", "Terms"].map((item, index) => (
                <motion.li 
                  key={item}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="text-gray-400 hover:text-amber-500 transition-colors flex items-center group"
                  >
                    <motion.span 
                      className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 + 0.1 }}
                    ></motion.span>
                    {item}
                    <motion.span 
                      className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      initial={{ x: -5 }}
                      animate={{ x: 0 }}
                    >→</motion.span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Contact info */}
          <motion.div 
            className="lg:col-span-2"
            variants={itemVariants}
          >
            <h3 className="text-lg font-semibold mb-6 relative inline-block">
              Contact Us
              <motion.span 
                className="absolute left-0 bottom-0 w-0 h-1 bg-amber-500 mb-[-6px]"
                animate={{ width: isInView ? '100%' : '0%' }}
                transition={{ duration: 1.0, delay: 0.7 }}
              ></motion.span>
            </h3>
            <ul className="space-y-4">
              {[
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  ),
                  title: "Visit Us",
                  content: "American Dream Mall"
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  ),
                  title: "Call Us",
                  content: "+1 (201) 535‑6130 "
                },
                {
                  icon: (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  ),
                  title: "Email Us",
                  content: "info@mrbeastburger.com"
                }
              ].map((item, index) => (
                <motion.li 
                  key={index} 
                  className="flex items-start"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-amber-500 mr-3 flex-shrink-0 shadow-lg"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {item.icon}
                    </svg>
                  </motion.div>
                  <div>
                    <h4 className="text-white font-medium">{item.title}</h4>
                    <address className="text-gray-400 not-italic whitespace-pre-line">
                      {item.content}
                    </address>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        
        {/* Bottom footer */}
        <motion.div 
          className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center"
          variants={itemVariants}
        >
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} <a href="https://joinvdc.com/brands/mrbeast-burger/">Virtual Dining Concepts</a>, LLC. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex justify-center space-x-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <motion.a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-sm text-gray-400 hover:text-amber-500 transition-colors"
                whileHover={{ y: -3 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

// Helper component for social icons
const SocialIcon = ({ type }) => {
  switch (type) {
    case 'facebook':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
        </svg>
      );
    case 'twitter':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 3.984-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-3.984-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
        </svg>
      );
    case 'youtube':
      return (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
        </svg>
      );
    default:
      return null;
  }
};

export default Footer; 