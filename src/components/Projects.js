import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiUsers, FiTrendingUp, FiAward } from 'react-icons/fi';

const Projects = () => {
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

  const projects = [
    {
      title: 'College Rank – EAMCET College Predictor',
      technologies: ['React.js', 'Node.js', 'JavaScript', 'JWT', 'MongoDB', 'DigitalOcean', 'Nginx'],
      description: 'Developed a secure and scalable college prediction platform for EAMCET aspirants with JWT-based authentication. Implemented backend REST APIs and frontend integration to allow real-time data fetching and rendering. Strengthened security by implementing protections against XSS, CSRF, and injection attacks.',
      highlights: [
        { icon: <FiUsers />, text: '35K+ Users' },
        { icon: <FiTrendingUp />, text: '60K+ Google Clicks' },
        { icon: <FiExternalLink />, text: 'Live Production' }
      ],
      link: '',
      github: '',
      featured: true
    },
    {
      title: 'AI Tool Hub – AI Tools Collection Platform',
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'RESTful API', 'MongoDB Atlas'],
      description: 'Built a dynamic AI tools platform using React.js and Node.js, enabling users to browse and discover various AI-based solutions. Implemented React Router for smooth multi-page navigation and used MongoDB Atlas as a NoSQL backend. Integrated lazy loading and code-splitting.',
      highlights: [
        { icon: <FiAward />, text: 'SUS Hacks 2024 Winner' },
        { icon: <FiTrendingUp />, text: '40% Load Time Reduction' },
        { icon: <FiUsers />, text: 'Increased User Engagement' }
      ],
      link: '',
      github: '',
      featured: true
    }
  ];

  const ProjectCard = ({ project, index }) => (
    <motion.div 
      className="col-lg-6 mb-4"
      variants={itemVariants}
      whileHover={{ y: -10 }}
    >
      <div className="project-card h-100">
        <div className="project-image d-flex align-items-center justify-content-center" style={{ background: 'var(--gradient-primary)' }}>
          <div className="text-center text-white">
            <h3 className="mb-0">{project.title.split(' ')[0]}</h3>
            <p className="mb-0 opacity-75">{project.title.split(' ').slice(1).join(' ')}</p>
          </div>
        </div>
        
        <div className="project-content">
          {project.featured && (
            <div className="mb-3">
              <span className="badge bg-warning text-dark">
                <FiAward className="me-1" />
                Featured Project
              </span>
            </div>
          )}
          
          <h4 className="project-title">{project.title}</h4>
          
          <div className="project-tech mb-3">
            {project.technologies.map((tech, techIndex) => (
              <span 
                key={techIndex} 
                className="tech-tag"
                style={{
                  background: techIndex % 2 === 0 
                    ? 'rgba(255, 107, 53, 0.1)' 
                    : 'rgba(255, 210, 63, 0.1)',
                  color: techIndex % 2 === 0 
                    ? 'var(--primary)' 
                    : 'var(--secondary)',
                  borderColor: techIndex % 2 === 0 
                    ? 'rgba(255, 107, 53, 0.2)' 
                    : 'rgba(255, 210, 63, 0.2)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>
          
          <p className="project-description">{project.description}</p>
          
          <div className="project-highlights">
            <div className="row">
              {project.highlights.map((highlight, highlightIndex) => (
                <div key={highlightIndex} className="col-4">
                  <div className="project-highlight-item">
                    <div className="project-highlight-icon">
                      {highlight.icon}
                    </div>
                    <div className="project-highlight-text">{highlight.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="project-links">
            {project.link && (
              <a 
                href={project.link} 
                className="btn-modern btn-primary me-2"
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FiExternalLink />
                Live Demo
              </a>
            )}
            {project.github && (
              <a 
                href={project.github} 
                className="btn-modern btn-secondary"
                target="_blank" 
                rel="noopener noreferrer"
              >
                <FiGithub />
                View Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="projects" className="section" style={{ background: 'var(--background-alt)' }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Featured Projects
          </motion.h2>
          
          <motion.p 
            className="text-center text-muted mb-5"
            variants={itemVariants}
          >
            Here are some of my notable projects that showcase my skills and experience
          </motion.p>
          
          <div className="row">
            {projects.map((project, index) => (
              <ProjectCard 
                key={index} 
                project={project} 
                index={index}
              />
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-5"
            variants={itemVariants}
          >
            <p className="lead text-muted">
              More projects and contributions available on my GitHub profile
            </p>
            <a 
              href="https://github.com/Jathin321" 
              className="btn-modern btn-primary mobile-full-width"
              target="_blank" 
              rel="noopener noreferrer"
            >
              <FiGithub />
              View All Projects
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;