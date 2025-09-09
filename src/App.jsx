import { useEffect, useState } from 'react'
import './App.css'
import './styles/lenis.css'
import { Navbar, Home, About, Products, Footer } from './component/pages'
import Lenis from '@studio-freight/lenis'

function App() {
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
      lerp: 0.1,
      wheelMultiplier: 1,
      infinite: false,
    });
    
    // Make lenis instance globally available
    window.lenis = lenis;
    setLenisInstance(lenis);

    const handleSmoothScroll = (target) => {
      if (lenisInstance) {
        lenisInstance.scrollTo(target, {
          offset: 0,
          immediate: false,
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      }
    };

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative">
      <Navbar />
      <main>
        <Home />
        <About />
        <Products />
      </main>
      <Footer />
    </div>
  )
}

export default App
