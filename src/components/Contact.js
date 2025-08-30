import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create mailto link with form data
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:giduthurijathin@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    {
      icon: <FiMail />,
      title: 'Email',
      value: 'giduthurijathin@gmail.com',
      link: 'mailto:giduthurijathin@gmail.com'
    },
    {
      icon: <FiLinkedin />,
      title: 'LinkedIn',
      value: 'linkedin.com/in/giduthurijathin',
      link: 'https://www.linkedin.com/in/giduthurijathin'
    },
    {
      icon: <FiGithub />,
      title: 'GitHub',
      value: 'github.com/Jathin321',
      link: 'https://github.com/Jathin321'
    }
  ];

  return (
    <section id="contact" className="section contact-section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Get In Touch
          </motion.h2>
          
          <motion.p 
            className="text-center text-muted mb-5 lead"
            variants={itemVariants}
          >
            I'm always open to discussing new opportunities, collaborations, or just having a tech chat!
          </motion.p>
          
          <div className="row">
            {/* Contact Information */}
            <div className="col-lg-4 mb-5">
              <motion.div variants={itemVariants}>
                <h3 className="card-title mb-4">Contact Information</h3>
                
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-info-item d-flex align-items-center mb-3 text-decoration-none"
                    whileHover={{ x: 10, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="contact-icon me-3">
                      {info.icon}
                    </div>
                    <div>
                      <h5 className="contact-title mb-1">{info.title}</h5>
                      <span className="contact-value">
                        {info.value}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            </div>
            
            {/* Contact Form */}
            <div className="col-lg-8">
              <motion.div className="modern-card" variants={itemVariants}>
                <h3 className="card-title mb-4">Send a Message</h3>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="form-input"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-input"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      className="form-input form-textarea"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>
                  
                  <motion.button
                    type="submit"
                    className="btn-modern btn-primary w-100 mobile-full-width"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <FiSend />
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
          
          <motion.div 
            className="text-center mt-5"
            variants={itemVariants}
          >
            <p className="lead text-muted">
              Let's connect and build something amazing together!
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;