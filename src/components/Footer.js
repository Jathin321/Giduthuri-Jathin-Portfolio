
import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="social-links">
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
          </div>
          
          <p className="mb-0">
            Made with <FiHeart className="text-primary mx-1" /> by Jathin Giduthuri
          </p>
          <p className="text-muted mb-0">
            Copyright &copy; {new Date().getFullYear()} All rights reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
