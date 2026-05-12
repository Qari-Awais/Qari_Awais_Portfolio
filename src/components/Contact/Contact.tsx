import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Clock, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      title: 'WhatsApp & Call',
      value: '+92 305 1361060',
      link: 'https://wa.me/923051361060',
      icon: <FaWhatsapp size={28} />,
      btnText: 'Chat on WhatsApp',
      type: 'whatsapp'
    },
    {
      title: 'Email Address',
      value: 'qariawais523@gmail.com',
      link: 'mailto:qariawais523@gmail.com',
      icon: <Mail size={28} />,
      btnText: 'Send an Email',
      type: 'email'
    }
  ];

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.sectionSubtitle}>
            Start your Quranic journey today. Contact me directly for 
            inquiries or to schedule a trial class.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {contactInfo.map((item, index) => (
            <motion.div 
              key={index} 
              className={styles.contactCard}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={`${styles.iconWrapper} ${styles[item.type]}`}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardValue}>{item.value}</p>
              <a 
                href={item.link} 
                className={`${styles.contactBtn} ${styles[`btn-${item.type}`]}`}
                target="_blank" 
                rel="noopener noreferrer"
              >
                {item.btnText}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className={styles.extraInfo}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.infoItem}>
            <Clock size={20} className={styles.infoIcon} />
            <span>Available: Mon - Sat (Flexible Timings)</span>
          </div>
          <div className={styles.infoItem}>
            <MapPin size={20} className={styles.infoIcon} />
            <span>Timezone: PKT (UTC+5) - Teaching Worldwide</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
