import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView, useMotionValue, useTransform } from 'framer-motion';

// Add CSS for better 3D perspective
const style = document.createElement('style');
style.textContent = `
  @keyframes float {
    0%, 100% { transform: translateY(0) rotateX(45deg); }
    50% { transform: translateY(-20px) rotateX(45deg); }
  }
  
  .geometric-bg {
    transform-style: preserve-3d;
    perspective: 1000px;
  }
`;
document.head.appendChild(style);


const About = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);
  const aboutImageContainerRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });
  const controls = useAnimation();
  
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
      setVisible(true);
    }
  }, [isInView, controls]);

    // No GSAP animation needed anymore
  useEffect(() => {
    if (isInView) {
      controls.start('visible');
      setVisible(true);
    }
  }, [isInView, controls]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 15 }
    }
  };
  
  const features = [
    { 
      title: 'Premium Quality',
      description: 'We use only the finest, freshest ingredients to create our signature Beast Burgers.'
    },
    {
      title: 'Bold Flavors',
      description: 'Our burgers pack a powerful punch with our unique spice blends and signature.'
    },
    {
      title: 'Monster Portions',
      description: 'We believe in generous servings that satisfy even the biggest appetites.'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-10 bg-white overflow-hidden relative">
      {/* 3D Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-full h-full">
          {/* Geometric shapes */}
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-amber-100/30 rounded-full"
            animate={{
              scale: [1, 1.2, 1],
              rotateZ: [0, 45, 0],
              z: [0, 50, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              transform: 'perspective(1000px) rotateX(45deg)',
              boxShadow: '0 0 20px rgba(251, 191, 36, 0.2)'
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-40 h-40 bg-amber-200/20 rounded-lg"
            animate={{
              scale: [1, 1.1, 1],
              rotateZ: [45, 0, 45],
              z: [0, 30, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
            style={{
              transform: 'perspective(1000px) rotateY(-45deg)',
              boxShadow: '0 0 30px rgba(251, 191, 36, 0.15)'
            }}
          />
          {/* Floating circles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-amber-100/10"
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                transform: 'perspective(1000px) rotateX(45deg)',
                boxShadow: '0 0 15px rgba(251, 191, 36, 0.1)'
              }}
              animate={{
                y: [0, -30, 0],
                scale: [1, 1.1, 1],
                z: [0, 20, 0]
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5
              }}
            />
          ))}
        </div>
      </div>

      <motion.div 
        className="container mx-auto px-4 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate={controls}
      >
        <motion.div 
          className="text-center mb-16"
          variants={itemVariants}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4"
            variants={itemVariants}
          >
            The Beast Burger Story
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-amber-500 mx-auto"
            initial={{ width: 0 }}
            animate={{ width: isInView ? '12rem' : 0 }}
            transition={{ duration: 1.0, delay: 0.3 }}
          ></motion.div>
        </motion.div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center px-4">
          {/* Image side with perspective container */}

            <motion.div 
              className="relative w-full flex justify-center lg:justify-start"
              onMouseMove={(e) => {
                const bounds = e.currentTarget.getBoundingClientRect();
                const mouseX = e.clientX - bounds.left;
                const mouseY = e.clientY - bounds.top;
                const centerX = bounds.width / 2;
                const centerY = bounds.height / 2;
                const rotateX = (mouseY - centerY) / 30;
                const rotateY = -(mouseX - centerX) / 30;

                e.currentTarget.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
              }}
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.3s ease-out'
              }}
            >
              <motion.img
                src="/images/BeastWithBag.jpg"
                alt="Delicious Beast Burger"
                className="w-full max-w-[550px] h-auto object-contain mx-auto lg:ml-28 rounded-2xl shadow-2xl"
                initial={{ opacity: 0, y: 50, scale: 1 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { type: "spring", stiffness: 200, damping: 15 }
                }}
                whileTap={{ scale: 0.98 }}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'translateZ(50px)'
                }}
              />
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.2) 0%, rgba(251, 191, 36, 0) 70%)',
                  transform: 'translateZ(30px)',
                  pointerEvents: 'none'
                }}
                animate={{
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>



          
          {/* Text side */}
          <motion.div 
            variants={itemVariants}
            className="px-4 sm:px-6 lg:px-8"
          >
            <motion.h3 
              className="text-2xl md:text-3xl font-bold text-gray-800 mb-6"
              variants={itemVariants}
            >
              Creating Beast Burgers Since 2010
            </motion.h3>
            <motion.p 
              className="text-gray-600 mb-6 leading-relaxed text-base md:text-lg"
              variants={itemVariants}
            >
              On November 19, 2020, fans of MrBeast descended upon the town of Wilson, North Carolina—just a few miles from Jimmy’s hometown of Greenville, to enjoy the world’s first free restaurant. MrBeast and his best friends, Chandler, and Karl, hosted thousands of fans during a pop-up event for MrBeast Burger. Fans enjoyed an authentic one-of-a-kind experience featuring branding, packaging, uniforms and signage along with a free meal. Check out the video featured on MrBeast’s YouTube.
            </motion.p>
            
            <motion.div 
              className="space-y-6"
              variants={itemVariants}
            >
              {features.map((feature, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isInView ? 1 : 0, x: isInView ? 0 : -20 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.2 }}
                  whileHover={{ x: 10 }}
                >
                  <motion.div 
                    className="bg-gradient-to-br from-amber-100 to-amber-200 p-3 rounded-lg mr-4 flex-shrink-0 shadow-md"
                    whileHover={{ 
                      scale: 1.2, 
                      rotate: 10,
                      backgroundColor: "#FCD34D"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-6 h-6 text-amber-600 transform group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                  </motion.div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 text-lg md:text-xl mb-2 group-hover:text-amber-600 transition-colors">{feature.title}</h4>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About; 