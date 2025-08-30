import React from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiMail, FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="home">
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 className="hero-title" variants={itemVariants}>
          Hi, I'm <span className="text-gradient">Jathin Giduthuri</span>
        </motion.h1>
        
        <motion.p className="hero-subtitle" variants={itemVariants}>
          Full Stack Developer & DevOps Enthusiast
        </motion.p>
        
        <motion.p className="hero-subtitle" variants={itemVariants}>
          Passionate about creating scalable solutions and optimizing development workflows
        </motion.p>
        
        <motion.div className="hero-cta" variants={itemVariants}>
          <button 
            className="btn-modern btn-primary mobile-full-width"
            onClick={() => scrollToSection('about')}
          >
            <FiArrowDown />
            Explore My Work
          </button>
          <a 
            href="/resume/Giduthuri_Jathin_Resume.pdf" 
            className="btn-modern btn-secondary mobile-full-width"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiEye />
            View Resume
          </a>
        </motion.div>
        
        <motion.div 
          className="social-links mt-4"
          variants={itemVariants}
        >
          <a 
            href="https://github.com/Jathin321" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <FiGithub />
          </a>
          <a 
            href="https://www.linkedin.com/in/giduthurijathin" 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link"
          >
            <FiLinkedin />
          </a>
          <a 
            href="mailto:giduthurijathin@gmail.com"
            className="social-link"
          >
            <FiMail />
          </a>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="position-absolute bottom-0 start-50 translate-middle-x mb-4"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div 
          className="text-white opacity-75 cursor-pointer"
          onClick={() => scrollToSection('about')}
          style={{ fontSize: '2rem' }}
        >
          ↓
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
