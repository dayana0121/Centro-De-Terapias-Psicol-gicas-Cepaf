import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import styles from './Contact.module.css';

const Contact = () => {
  const btnRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // Magnetic Button Effect
    const btn = btnRef.current;
    const wrapper = wrapperRef.current;

    const moveMagnetic = (e) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Move the button gently towards cursor
      gsap.to(btn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.8,
        ease: "power3.out"
      });
    };

    const resetMagnetic = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.3)"
      });
    };

    wrapper.addEventListener('mousemove', moveMagnetic);
    wrapper.addEventListener('mouseleave', resetMagnetic);

    return () => {
      wrapper.removeEventListener('mousemove', moveMagnetic);
      wrapper.removeEventListener('mouseleave', resetMagnetic);
    };
  }, []);

  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.content}>
        <h2 className={styles.title}>Demos el primer paso.</h2>
        
        <div className={styles.contactBtnWrapper} ref={wrapperRef}>
          <a href="https://wa.me/51952393069" target="_blank" rel="noopener noreferrer" className={styles.contactBtnLink}>
            <button className={styles.contactBtn} ref={btnRef}>
              Agendar Cita
            </button>
          </a>
        </div>
      </div>

      <div className={styles.linksContainer}>
        <div className={styles.linksGroup}>
          <h3>Social</h3>
          <a href="https://www.instagram.com/cepaf_centropsicologico" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/Terapiaspsicologicascepaf/" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <div className={styles.linksGroup}>
          <h3>Contacto</h3>
          <a href="https://wa.me/51952393069" target="_blank" rel="noopener noreferrer">WhatsApp (+51) 952 393 069</a>
          <a href="mailto:cepafpasitostraviesos@gmail.com">cepafpasitostraviesos@gmail.com</a>
        </div>
      </div>

      <div className={styles.subFooter}>
        <span>© Centro De Terapias Psicológicas-Cepaf {new Date().getFullYear()}</span>
        <span>Acompañamiento Profesional</span>
      </div>
    </footer>
  );
};

export default Contact;
