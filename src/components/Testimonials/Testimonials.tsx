import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      text: "Very patient and professional teacher. My tajweed improved significantly in a short time.",
      author: "Student from UK",
    },
    {
      text: "Excellent Tajweed teaching. Qari Awais makes complex rules very easy to understand.",
      author: "Adult Student",
    },
    {
      text: "My children improved quickly and they actually look forward to their classes every day.",
      author: "Parent from USA",
    },
    {
      text: "Highly recommended for online Quran classes. Very punctual and dedicated teacher.",
      author: "Student from UAE",
    },
  ];

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>What My Students Say</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, index) => (
            <motion.div 
              key={index} 
              className={styles.card}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote className={styles.quoteIcon} size={40} />
              <p className={styles.text}>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.authorLine}></div>
                <span>{t.author}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
