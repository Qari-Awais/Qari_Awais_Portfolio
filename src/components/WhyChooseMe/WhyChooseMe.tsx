import React from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  Calendar, 
  UserPlus, 
  Globe2, 
  Smile, 
  Target 
} from 'lucide-react';
import styles from './WhyChooseMe.module.css';

const WhyChooseMe: React.FC = () => {
  const points = [
    {
      title: '5+ Years of Experience',
      desc: 'Over half a decade of dedicated online teaching experience.',
      icon: <Award size={32} />,
    },
    {
      title: 'Flexible Class Timings',
      desc: 'Schedule your classes according to your own convenience.',
      icon: <Calendar size={32} />,
    },
    {
      title: 'One-on-One Learning',
      desc: 'Personalized attention for every student, ensuring better progress.',
      icon: <UserPlus size={32} />,
    },
    {
      title: 'Worldwide Online Teaching',
      desc: 'Join our classes from anywhere in the world.',
      icon: <Globe2 size={32} />,
    },
    {
      title: 'Friendly & Patient Style',
      desc: 'A supportive environment that encourages students to learn comfortably.',
      icon: <Smile size={32} />,
    },
    {
      title: 'Focus on Tajweed',
      desc: 'Strong emphasis on correct pronunciation and articulation.',
      icon: <Target size={32} />,
    },
  ];

  return (
    <section id="why-me" className={styles.whyMe}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Why Choose Me?</h2>
        </div>

        <div className={styles.grid}>
          {points.map((point, index) => (
            <motion.div 
              key={index} 
              className={styles.pointCard}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconWrapper}>{point.icon}</div>
              <div className={styles.content}>
                <h3 className={styles.pointTitle}>{point.title}</h3>
                <p className={styles.pointDesc}>{point.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
