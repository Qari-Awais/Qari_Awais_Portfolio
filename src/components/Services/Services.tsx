import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Mic2, 
  BookCheck, 
  ShieldCheck, 
  RotateCw, 
  TrendingUp, 
  Baby, 
  Users, 
  Heart 
} from 'lucide-react';
import styles from './Services.module.css';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Quran Reading for Beginners',
      description: 'Foundational course for those starting their Quranic journey.',
      age: 'All Ages',
      icon: <BookOpen size={32} />,
    },
    {
      title: 'Tajweed Course',
      description: 'Master the rules of proper Quranic pronunciation.',
      age: 'Kids & Adults',
      icon: <Mic2 size={32} />,
    },
    {
      title: 'Noorani Qaida',
      description: 'Step-by-step guide to learning Arabic alphabet and basics.',
      age: 'Best for Kids',
      icon: <BookCheck size={32} />,
    },
    {
      title: 'Hifz-ul-Quran Support',
      description: 'Guidance and support for memorizing the Holy Quran.',
      age: 'Dedicated Students',
      icon: <ShieldCheck size={32} />,
    },
    {
      title: 'Memorization Revision',
      description: 'Systematic revision for those who have already memorized.',
      age: 'Huffaz',
      icon: <RotateCw size={32} />,
    },
    {
      title: 'Recitation Improvement',
      description: 'Focus on flow, tone, and emotional connection to the verses.',
      age: 'Intermediate',
      icon: <TrendingUp size={32} />,
    },
    {
      title: 'Kids Quran Classes',
      description: 'Engaging and friendly lessons specifically for children.',
      age: '4 - 15 Years',
      icon: <Baby size={32} />,
    },
    {
      title: 'One-on-One Sessions',
      description: 'Personalized attention for maximum learning efficiency.',
      age: 'All Ages',
      icon: <Users size={32} />,
    },
    {
      title: 'Basic Islamic Education',
      description: 'Learning essential Islamic values, Duas, and manners.',
      age: 'Best for Kids',
      icon: <Heart size={32} />,
    },
  ];

  return (
    <section id="services" className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          <p className={styles.sectionSubtitle}>
            Comprehensive Quranic education tailored for every student's needs.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconBox}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <div className={styles.cardFooter}>
                <span className={styles.ageTag}>{service.age}</span>
                <span className={styles.availability}>Online Worldwide</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
