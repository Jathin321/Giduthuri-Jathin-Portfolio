import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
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

  const imageVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const techEvents = [
    {
      image: "/gdg_dev_fest_2024.jpg",
      title: "DevFest 2024",
      description: "Google Developer Groups event focusing on latest tech trends and innovations"
    },
    {
      image: "/gdg_wow_2024.jpg",
      title: "GDG WOW Hackathon",
      description: "Participated in Google Developer Groups hackathon for innovative solutions"
    },
    {
      image: "/ahub.jpg",
      title: "AHUB Hackathon",
      description: "Competed in AHUB hackathon showcasing problem-solving and development skills"
    },
    {
      image: "/tech_talks.jpg",
      title: "Tech Talks at Kalam Dream Labs",
      description: "Attended and participated in technical discussions and knowledge sharing sessions"
    }
  ];

  return (
    <section id="about" className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            About Me
          </motion.h2>
          
          <div className="row align-items-center mb-5 about-section">
            <div className="col-lg-6 about-content">
              <motion.div variants={itemVariants}>
                <p className="about-text mb-4">
                  I am a passionate <strong>Full Stack Developer</strong> with expertise in building scalable web applications using modern technologies. My technical expertise spans across various programming languages and frameworks, with a strong focus on creating efficient, user-friendly solutions.
                </p>
                <p className="about-text mb-4">
                  A significant highlight of my journey includes <strong>winning the SUS Hacks 2024 hackathon</strong>, where our team developed an innovative AI tools discovery platform. As a <strong>DevOps enthusiast</strong>, I am actively seeking opportunities to apply automation and cloud technologies in professional environments.
                </p>
                <p className="about-text mb-4">
                  I am passionate about staying connected with the tech community and regularly participate in various <strong>tech events, hackathons, and workshops</strong> to continuously learn and network with fellow developers.
                </p>
              </motion.div>
            </div>
            <div className="col-lg-6 text-center mobile-center">
              <motion.div variants={imageVariants}>
                <img 
                  src="/profile.jpg" 
                  alt="Jathin Giduthuri" 
                  className="profile-image"
                />
              </motion.div>
            </div>
          </div>

          <div className="row">
            <div className="col-12 mb-4">
              <motion.h3 
                className="text-center section-subtitle"
                variants={itemVariants}
              >
                Tech Events & Community Involvement
              </motion.h3>
            </div>
            {techEvents.map((event, index) => (
              <motion.div 
                key={index} 
                className="col-lg-3 col-md-6 mb-4"
                variants={itemVariants}
              >
                <div className="event-card modern-card text-center">
                  <div className="event-image-wrapper">
                    <img 
                      src={event.image} 
                      alt={event.title}
                      className="event-image"
                    />
                  </div>
                  <h4 className="card-title">{event.title}</h4>
                  <p className="card-description">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;