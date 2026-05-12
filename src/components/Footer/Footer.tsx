import React from 'react';
import { Mail } from 'lucide-react';
import { FaWhatsapp, FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>Qari Awais Hussain</h2>
            <p className={styles.tagline}>Teaching Quran with Excellence</p>
            <p className={styles.quote}>"The best among you are those who learn the Quran and teach it."</p>
          </div>

          <div className={styles.links}>
            <h3 className={styles.title}>Quick Links</h3>
            <ul className={styles.list}>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#services">Courses</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className={styles.contact}>
            <h3 className={styles.title}>Connect</h3>
            <div className={styles.socials}>
              <a href="https://wa.me/923051361060" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}><FaWhatsapp /></a>
              <a href="#" className={styles.socialIcon}><FaFacebook /></a>
              <a href="#" className={styles.socialIcon}><FaYoutube /></a>
              <a href="#" className={styles.socialIcon}><FaInstagram /></a>
            </div>
            <a href="mailto:qariawais523@gmail.com" className={styles.emailLink}>
              <Mail size={18} />
              <span>qariawais523@gmail.com</span>
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {currentYear} Qari Awais Hussain. All Rights Reserved.</p>
          <div className={styles.bottomLinks}>
            <span>Online Quran Classes Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
