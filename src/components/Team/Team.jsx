import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Team.module.css';

import teamFemale from '../../assets/images/team.png';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  {
    role: "Está conformado por un equipo de Psicólogas y Psicólogo con especialidad. Las atenciones son dirigidas a niños, adolescentes , adultos y parejas",
    image: teamFemale,
    desc: "Acompañamos procesos desde la empatía profunda."
  },
];

const Team = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const profilesRef = useRef([]);

  useEffect(() => {
    // Title animation
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 1.5, ease: "power4.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        }
      }
    );

    // Profile animations (Parallax + Reveal)
    profilesRef.current.forEach((el, index) => {
      const img = el.querySelector(`.${styles.image}`);
      const textBlock = el.querySelector(`.${styles.textBlock}`);

      // Image Parallax
      gsap.to(img, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      // Text Reveal
      gsap.fromTo(textBlock,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 1.2, ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const addToProfiles = (el) => {
    if (el && !profilesRef.current.includes(el)) {
      profilesRef.current.push(el);
    }
  };

  return (
    <section className={styles.teamSection} ref={sectionRef}>
      <div className={styles.header}>
        <h2 ref={titleRef} className={styles.mainTitle}>Nuestro equipo</h2>
      </div>

      <div className={styles.profilesList}>
        {teamMembers.map((member, idx) => (
          <div 
            key={idx} 
            className={`${styles.profileWrapper} ${idx % 2 !== 0 ? styles.reverse : ''}`}
            ref={addToProfiles}
          >
            <div className={styles.imageContainer}>
              <div className={styles.imageReveal}>
                <img src={member.image} alt={member.name} className={styles.image} />
              </div>
            </div>
            
            <div className={styles.textBlock}>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <div className={styles.line}></div>
              <p className={styles.desc}>{member.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
