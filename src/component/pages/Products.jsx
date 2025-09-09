import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('featured');
  const [visibleItems, setVisibleItems] = useState([]);
  const [filteredBurgers, setFilteredBurgers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredItem, setHoveredItem] = useState(null);
  
  const sectionRef = useRef(null);
  const productsGridRef = useRef(null);
  const headingRef = useRef(null);
  const categoriesRef = useRef(null);
  const productsRefs = useRef({});
  const titleRef = useRef(null);
  
  // Initialize filteredBurgers with featured items on component mount
  useEffect(() => {
    const initialBurgers = burgers.filter(burger => 
      burger.category.includes('featured')
    );
    setFilteredBurgers(initialBurgers);
    
    // Simulate loading with a short timeout
    const loadingTimeout = setTimeout(() => {
      setIsLoading(false);
      
      // Set all initial burgers as visible immediately
      setVisibleItems(initialBurgers.map(burger => burger.id));
    }, 500); // Reduced loading time for better UX
    
    return () => clearTimeout(loadingTimeout);
  }, []);
  
  // Title animation with text reveal
  useEffect(() => {
    if (!isLoading && titleRef.current) {
      gsap.fromTo(titleRef.current, 
        { 
          opacity: 0,
          clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" 
        },
        { 
          opacity: 1,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1,
          ease: "power3.out"
        }
      );
    }
  }, [isLoading]);
  
  // GSAP animations setup
  useEffect(() => {
    if (!isLoading) {
      // Heading animation with split text effect
      const headingElement = headingRef.current;
      if (headingElement) {
        const letters = headingElement.textContent.split("");
        headingElement.textContent = "";
        
        letters.forEach(letter => {
          const span = document.createElement("span");
          span.textContent = letter;
          span.className = "inline-block";
          headingElement.appendChild(span);
        });
        
        gsap.from(headingElement.children, {
          scrollTrigger: {
            trigger: headingElement,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          opacity: 0,
          y: 50,
          stagger: 0.03,
          duration: 0.5,
          ease: "back.out(1.7)"
        });
      }
      
      // Products grid animation with staggered reveal
      const productsGrid = productsGridRef.current;
      if (productsGrid && productsGrid.children.length > 0) {
        gsap.set(productsGrid.children, { y: 100, opacity: 0 });
        
        ScrollTrigger.batch(productsGrid.children, {
          interval: 0.1,
          batchMax: 3,
          onEnter: batch => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              stagger: 0.1,
              ease: "power3.out"
            });
          },
          start: "top 85%"
        });
      }
    }
    
    // Cleanup all ScrollTrigger instances when component unmounts
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isLoading, filteredBurgers]);
  
  // Handle product hover animations
  const handleProductHover = (id, isEntering) => {
    setHoveredItem(isEntering ? id : null);
    
    if (productsRefs.current[id]) {
      const element = productsRefs.current[id];
      const image = element.querySelector('.product-image');
      const price = element.querySelector('.price-tag');
      const content = element.querySelector('.product-content');
      
      if (isEntering) {
        // Mouse enter animation
        gsap.to(element, {
          y: -15,
          scale: 1.03,
          boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
          duration: 0.3,
          ease: "power2.out"
        });
        
        gsap.to(image, {
          scale: 1.1,
          duration: 0.5,
          ease: "power2.out"
        });
        
        gsap.to(price, {
          scale: 1.1,
          y: -5,
          duration: 0.2,
          ease: "back.out(1.7)"
        });
        
        gsap.to(content, {
          y: -5,
          duration: 0.3,
          ease: "power2.out"
        });
      } else {
        // Mouse leave animation
        gsap.to(element, {
          y: 0,
          scale: 1,
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
          duration: 0.3,
          ease: "power2.out"
        });
        
        gsap.to(image, {
          scale: 1,
          duration: 0.5,
          ease: "power2.out"
        });
        
        gsap.to(price, {
          scale: 1,
          y: 0,
          duration: 0.2,
          ease: "power2.out"
        });
        
        gsap.to(content, {
          y: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      }
    }
  };
  
  const categories = [
    { id: 'featured', name: 'Featured' },
    { id: 'classics', name: 'Classics' },
    { id: 'specialty', name: 'Specialty' },
    { id: 'vegetarian', name: 'Vegetarian' }
  ];
  
  const burgers = [
    {
      id: 1,
      name: 'The Classic',
      price: 8.99,
      description: 'Our signature beef patty with lettuce, tomato, onion, and special sauce.',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: ['featured', 'classics']
    },
    {
      id: 2,
      name: 'BBQ Bacon',
      price: 10.99,
      description: 'Topped with crispy bacon, cheddar cheese, onion rings, and tangy BBQ sauce.',
      image: 'https://images.unsplash.com/photo-1596649299486-4cdea56fd59d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: ['featured', 'specialty']
    },
    {
      id: 3,
      name: 'Mushroom Swiss',
      price: 9.99,
      description: 'Sautéed mushrooms and melted Swiss cheese with garlic aioli.',
      image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: ['classics']
    },
    {
      id: 4,
      name: 'Impossible Burger',
      price: 11.99,
      description: 'Plant-based patty with all the fixings that looks and tastes like the real thing.',
      image: 'https://images.unsplash.com/photo-1590903992199-d62079236c91?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8SW1wb3NzaWJsZSUyMEJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D',
      category: ['featured', 'vegetarian']
    },
    {
      id: 5,
      name: 'Spicy Jalapeño',
      price: 10.49,
      description: 'Topped with jalapeños, pepper jack cheese, and chipotle mayo for those who like it hot.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: ['specialty']
    },
    {
      id: 6,
      name: 'Veggie Delight',
      price: 9.49,
      description: 'Homemade veggie patty with avocado, sprouts, and vegan mayo.',
      image: 'https://images.unsplash.com/photo-1550950158-d0d960dff51b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      category: ['vegetarian']
    },
  ];

  // Filter products based on active category
  useEffect(() => {
    if (isLoading) return; // Skip if still loading
    
    // First filter the burgers by category
    const filtered = burgers.filter(burger => 
      burger.category.includes(activeCategory)
    );
    
    // Update filtered burgers with a small delay for animation
    setFilteredBurgers([]);
    
    // Animate the grid before showing new items
    if (productsGridRef.current) {
      gsap.to(productsGridRef.current, {
        scale: 0.95,
        opacity: 0.5,
        duration: 0.3,
        ease: "power2.inOut",
        onComplete: () => {
          setFilteredBurgers(filtered);
          setVisibleItems(filtered.map(burger => burger.id));
          
          // Animate the grid back in with new items
          gsap.to(productsGridRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(1.7)",
            delay: 0.1
          });
          
          // Animate each product card in
          if (productsGridRef.current && productsGridRef.current.children.length > 0) {
            gsap.from(productsGridRef.current.children, {
              y: 50,
              opacity: 0,
              scale: 0.9,
              stagger: 0.08,
              duration: 0.6,
              ease: "back.out(1.7)",
              delay: 0.3
            });
          }
        }
      });
    }
  }, [activeCategory, isLoading]);

  // Handle category change with animation
  const handleCategoryChange = (categoryId) => {
    if (categoryId === activeCategory) return;
    
    // Animate the button press
    const categoryButtons = categoriesRef.current.children;
    for (let i = 0; i < categoryButtons.length; i++) {
      const button = categoryButtons[i];
      if (button.dataset.category === categoryId) {
        gsap.to(button, {
          scale: 1.1,
          duration: 0.2,
          ease: "back.out(2)",
          yoyo: true,
          repeat: 1
        });
      }
    }
    
    setActiveCategory(categoryId);
  };

  return (
    <section id="products" ref={sectionRef} className="py-20 overflow-hidden bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="overflow-hidden mb-4" ref={titleRef}>
            <h2 ref={headingRef} className="text-3xl md:text-5xl font-bold text-gray-800 relative inline-block">
              Jimmy's <br />Favorites
            </h2>
          </div>
          
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-6 transform transition-all duration-700"></div>
          
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Discover our handcrafted burgers made with premium ingredients and perfected recipes
          </p>
        </div>
        
        {/* Category Tabs - Always visible immediately */}
        <div 
          className="flex flex-wrap justify-center mb-12 gap-3 opacity-100"
          ref={categoriesRef}
          style={{ opacity: 1, visibility: 'visible' }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              data-category={category.id}
              className={`px-6 py-3 rounded-full transition-all duration-300 shadow-md ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-white font-medium scale-105'
                  : 'bg-white text-gray-700 hover:bg-amber-100 hover:shadow-lg'
              }`}
              onClick={() => handleCategoryChange(category.id)}
              style={{ transform: 'scale(1)', opacity: 1 }}
            >
              {category.name}
            </button>
          ))}
        </div>
        
        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-center items-center py-32">
            <div className="relative w-20 h-20">
              <div className="absolute top-0 left-0 w-full h-full border-4 border-amber-200 rounded-full animate-ping opacity-75"></div>
              <div className="absolute top-0 left-0 w-full h-full border-4 border-transparent border-t-amber-600 rounded-full animate-spin"></div>
            </div>
          </div>
        )}
        
        {/* Products Grid */}
        {!isLoading && (
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10"
            ref={productsGridRef}
          >
            {filteredBurgers.map((burger) => (
              <div
                key={burger.id}
                ref={el => productsRefs.current[burger.id] = el}
                className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300"
                onMouseEnter={() => handleProductHover(burger.id, true)}
                onMouseLeave={() => handleProductHover(burger.id, false)}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={burger.image}
                    alt={burger.name}
                    className="product-image w-full h-full object-cover transition-transform duration-700"
                  />
                  <div className="price-tag absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg transform transition-all duration-300">
                    ${burger.price}
                  </div>
                  
                  {/* Featured tag for featured items */}
                  {burger.category.includes('featured') && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      Featured
                    </div>
                  )}
                </div>
                
                <div className="product-content p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{burger.name}</h3>
                  <p className="text-gray-600 mb-5">{burger.description}</p>
                  <div className="flex justify-between items-center">
                    <button 
                      className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                        hoveredItem === burger.id 
                          ? 'bg-amber-600 text-white' 
                          : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      }`}
                    >
                      Add to Cart
                    </button>
                    <div className="text-amber-600 flex items-center">
                      <svg className="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className={`font-medium ${hoveredItem === burger.id ? 'text-amber-600' : ''}`}>4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* No results message */}
        {!isLoading && filteredBurgers.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-xl mb-4">No burgers found in this category</p>
            <button 
              className="px-6 py-2 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition-colors"
              onClick={() => handleCategoryChange('featured')}
            >
              View Featured Burgers
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products; 