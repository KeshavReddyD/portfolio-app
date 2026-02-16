'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from '../styles/header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    closeMenu();
    
    // If contact section, navigate to contact page
    if (sectionId === 'contact') {
      window.location.href = '/contact';
      return;
    }
    
    // If not on home page, navigate to home first
    if (pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    // If on home page, smooth scroll to section
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>
            💻 Never Settle
          </a>
        </div>
        <button className={styles.menuToggle} onClick={toggleMenu}>
          ☰
        </button>
        <ul className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          <li><a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}><i className="fas fa-home"></i> Home</a></li>
          <li><a href="#projects" onClick={(e) => handleNavClick(e, 'projects')}><i className="fas fa-folder"></i> Projects</a></li>
          <li><a href="#about" onClick={(e) => handleNavClick(e, 'about')}><i className="fas fa-user"></i> About</a></li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, 'contact')}><i className="fas fa-envelope"></i> Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}
