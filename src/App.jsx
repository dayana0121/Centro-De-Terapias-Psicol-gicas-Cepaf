import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Chapters (Components)
import Hero from './components/Hero/Hero';
import Trust from './components/Trust/Trust';
import Philosophy from './components/Philosophy/Philosophy';
import Team from './components/Team/Team';
import Process from './components/Process/Process';
import Services from './components/Services/Services';
import Location from './components/Location/Location';
import Contact from './components/Contact/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth easing
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <>
      <div style={{ position: 'relative', zIndex: 1, marginBottom: '100vh', backgroundColor: 'var(--color-bg)' }}>
        <main className="app-container">
          <Hero />
          <Trust />
          <Philosophy />
          <Team />
          <Process />
          <Services />
          <Location />
        </main>
      </div>
      <Contact />
    </>
  );
}

export default App;
