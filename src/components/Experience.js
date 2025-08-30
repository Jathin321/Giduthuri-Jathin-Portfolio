import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiBriefcase, 
  FiCalendar, 
  FiMapPin, 
  FiAward,
  FiTrendingUp,
  FiCode,
  FiUsers,
  FiGitBranch
} from 'react-icons/fi';

const Experience = () => {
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

  // Professional experience and achievements
  const experiences = [
    {
      title: "Full-stack Developer",
      company: "Kalam Dream Labs",
      location: "Vishakhapatnam, Andhra Pradesh, India",
      duration: "November 2024 - Present",
      type: "Full-time",
      description: "Working as a Full-stack Developer creating scalable web applications using modern technologies. Responsible for both frontend and backend development with focus on user experience and performance optimization.",
      achievements: [
        "Developing full-stack web applications with modern frameworks",
        "Implementing responsive UI/UX designs for optimal user experience",
        "Building and maintaining RESTful APIs and database integrations",
        "Collaborating with cross-functional teams on product development",
        "Contributing to code reviews and maintaining high code quality standards"
      ],
      technologies: ["React.js", "Node.js", "JavaScript", "HTML/CSS", "Database Management", "API Development"],
      icon: <FiCode />,
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      title: "React Developer", 
      company: "Kalam Dream Labs",
      location: "Visakhapatnam, Andhra Pradesh, India",
      duration: "May 2024 - October 2024",
      type: "Development",
      description: "Specialized in React.js development, creating dynamic and interactive user interfaces. Focused on component-based architecture and modern React patterns to deliver high-quality frontend solutions.",
      achievements: [
        "Built responsive React.js applications with modern hooks and patterns",
        "Implemented component-based architecture for reusable UI elements",
        "Optimized application performance and loading times",
        "Integrated frontend applications with backend APIs",
        "Maintained clean, well-documented, and testable code"
      ],
      technologies: ["React.js", "JavaScript", "HTML/CSS", "React Hooks", "Component Architecture", "Frontend Optimization"],
      icon: <FiCode />,
      color: "linear-gradient(135deg, #61dafb 0%, #21759b 100%)"
    },
    {
      title: "Python Developer",
      company: "Namoona 3D Labs", 
      location: "Andhra Pradesh, India",
      duration: "December 2024 - February 2025",
      type: "Development",
      description: "Worked as a Python Developer focusing on backend development and automation. Developed Python applications and scripts to solve complex problems and improve system efficiency.",
      achievements: [
        "Developed Python applications for backend services and automation",
        "Created efficient scripts for data processing and system automation",
        "Implemented robust backend solutions with Python frameworks",
        "Collaborated on 3D-related projects and technical solutions",
        "Contributed to code optimization and performance improvements"
      ],
      technologies: ["Python", "Backend Development", "Automation Scripts", "Data Processing", "System Integration"],
      icon: <FiTrendingUp />,
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"
    }
  ];

  const ExperienceCard = ({ experience, index }) => {
    return (
      <motion.div
        className="col-12 mb-4"
        variants={itemVariants}
      >
        <div className="experience-card" style={{
          backgroundColor: 'var(--surface)',
          color: 'var(--text-primary)',
          border: '2px solid var(--border)',
          position: 'relative',
          zIndex: 2
        }}>
          <div className="experience-header">
            <div className="experience-icon" style={{ background: experience.color }}>
              {experience.icon}
            </div>
            <div className="experience-title-section">
              <h3 className="experience-title">{experience.title}</h3>
              <h4 className="experience-company">{experience.company}</h4>
              <div className="experience-meta">
                <span className="experience-duration">
                  <FiCalendar />
                  {experience.duration}
                </span>
                <span className="experience-location">
                  <FiMapPin />
                  {experience.location}
                </span>
                <span className={`experience-type type-${experience.type.toLowerCase()}`}>
                  {experience.type}
                </span>
              </div>
            </div>
          </div>
          
          <div className="experience-content">
            <p className="experience-description">{experience.description}</p>
            
            <div className="experience-achievements">
              <h5 className="achievements-title">
                <FiAward />
                Key Achievements
              </h5>
              <ul className="achievements-list">
                {experience.achievements.map((achievement, idx) => (
                  <li key={idx} className="achievement-item">
                    <FiTrendingUp />
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="experience-technologies">
              <h5 className="tech-title">
                <FiGitBranch />
                Technologies Used
              </h5>
              <div className="tech-stack">
                {experience.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="experience" className="section" style={{ 
      background: 'var(--background-alt)', 
      minHeight: '100vh',
      position: 'relative',
      zIndex: 1 
    }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={{ minHeight: '50px' }}
        >
          <motion.h2 
            className="section-title" 
            variants={itemVariants}
            style={{ 
              color: 'var(--text-primary)', 
              fontSize: '2.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '2rem'
            }}
          >
            Professional Experience
          </motion.h2>
          
          <motion.p 
            className="text-center text-muted mb-5 lead"
            variants={itemVariants}
            style={{ 
              color: 'var(--text-secondary)', 
              fontSize: '1.2rem',
              textAlign: 'center'
            }}
          >
            My professional journey in software development and technology
          </motion.p>
          
          <div className="row">
            {experiences.map((experience, index) => (
              <ExperienceCard 
                key={index} 
                experience={experience} 
                index={index}
              />
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-5"
            variants={itemVariants}
          >
            <p className="lead text-muted">
              Passionate about DevOps and ready to contribute to innovative projects
            </p>
            <button 
              className="btn-modern btn-primary"
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              <FiBriefcase />
              Let's Work Together
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
