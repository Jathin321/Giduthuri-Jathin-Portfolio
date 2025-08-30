import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiEye, FiFileText } from 'react-icons/fi';

const Resume = () => {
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

  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Resume
          </motion.h2>
          
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <motion.div className="modern-card text-center" variants={itemVariants}>
                <div className="card-icon mx-auto mb-4">
                  <FiFileText />
                </div>
                <h3 className="card-title">Professional Resume</h3>
                <p className="card-description">
                  Download my comprehensive resume to learn more about my experience, 
                  qualifications, and technical expertise in full-stack development and DevOps.
                </p>
                
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <motion.a 
                    href="/resume/Giduthuri_Jathin_Resume.pdf" 
                    download 
                    className="btn-modern btn-primary mobile-full-width resume-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiDownload />
                    Download Resume
                  </motion.a>
                  
                  <motion.a 
                    href="/resume/Giduthuri_Jathin_Resume.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-modern btn-secondary mobile-full-width resume-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FiEye />
                    View Online
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            className="row mt-5"
            variants={itemVariants}
          >
            <div className="col-lg-4 mb-4">
              <div className="modern-card text-center">
                <h4 className="card-title text-primary">Education</h4>
                <p className="card-description">
                  Computer Science background with strong foundation in programming and software development
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 mb-4">
              <div className="modern-card text-center">
                <h4 className="card-title text-primary">Experience</h4>
                <p className="card-description">
                  Hands-on experience in full-stack development, DevOps, and cloud technologies
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 mb-4">
              <div className="modern-card text-center">
                <h4 className="card-title text-primary">Achievements</h4>
                <p className="card-description">
                  Hackathon winner, successful project deployments, and active community participation
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;