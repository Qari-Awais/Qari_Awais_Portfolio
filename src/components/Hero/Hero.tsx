import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';
import heroPortrait from '../../assets/hero-portrait.png';

const Hero: React.FC = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className={styles.title}>
            Learn Quran Online with <br />
            <span className={styles.highlight}>Qari Awais Hussain</span>
          </h1>
          <p className={styles.subtitle}>
            Professional Quran teacher with over 5 years of experience teaching 
            students worldwide with proper Tajweed, Quran recitation, and 
            personalized online classes.
          </p>
          <div className={styles.ctaGroup}>
            <a href="https://wa.me/923051361060" target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
              Contact on WhatsApp
            </a>
            <a href="#services" className={styles.secondaryBtn}>
              View Courses
            </a>
          </div>
        </motion.div>

        <motion.div 
          className={styles.imageContainer}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className={styles.imageWrapper}>
            <img src={heroPortrait} alt="Qari Awais Hussain" className={styles.portrait} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
