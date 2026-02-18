import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import { useEffect, useState } from "react";

function App() {
     const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="min-h-screen bg-slate-800 overflow-hidden">
      
       <Navbar scrolled={scrolled} />
       <Hero />
       <Features />
       <Pricing />
       <Testimonials />
       <Footer/>




      </div>
  )
}

export default App
