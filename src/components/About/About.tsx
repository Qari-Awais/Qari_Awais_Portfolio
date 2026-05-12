import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Clock, UserCheck, GraduationCap } from 'lucide-react';
import styles from './About.module.css';

const About: React.FC = () => {
  const highlights = [
    { icon: <Clock size={24} />, text: '5+ Years Experience' },
    { icon: <Globe size={24} />, text: 'Worldwide Students' },
    { icon: <UserCheck size={24} />, text: 'Patient Teaching' },
    { icon: <GraduationCap size={24} />, text: 'Certified Qari' },
  ];

  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.description}>
            Awais Hussain is a professional Qari and online Quran teacher with more 
            than 5 years of teaching experience. He specializes in Tajweed, Quran 
            recitation, Noorani Qaida, Hifz support, and personalized Quran 
            learning for students of all ages worldwide.
          </p>
          <p className={styles.description}>
            His teaching style is patient, friendly, and focused on helping students 
            improve confidently. Whether you are a beginner or looking to perfect 
            your recitation, Qari Awais provides a supportive environment tailored 
            to your pace.
          </p>

          <div className={styles.highlightsGrid}>
            {highlights.map((item, index) => (
              <motion.div 
                key={index} 
                className={styles.highlightItem}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.iconWrapper}>{item.icon}</div>
                <span className={styles.highlightText}>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
