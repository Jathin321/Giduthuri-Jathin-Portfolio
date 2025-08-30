import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, 
  FiMonitor, 
  FiServer, 
  FiDatabase, 
  FiCloud, 
  FiTool 
} from 'react-icons/fi';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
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
        duration: 0.25,
        ease: "easeOut"
      }
    }
  };

  const skillCategories = [
    {
      icon: <FiCode />,
      title: 'Programming Languages',
      skills: ['JavaScript', 'Python', 'Java', 'C', 'C++', 'SQL'],
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: <FiMonitor />,
      title: 'Frontend Development',
      skills: ['React.js', 'Next.js', 'HTML/CSS', 'Tailwind CSS'],
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: <FiServer />,
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'Django', 'Spring', 'Spring Boot', 'Hibernate'],
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: <FiDatabase />,
      title: 'Databases',
      skills: ['MongoDB', 'PostgreSQL', 'MySQL'],
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      icon: <FiCloud />,
      title: 'DevOps & Cloud',
      skills: ['AWS (EC2, S3, VPC, EBS, ECS)', 'Docker', 'CI/CD', 'Maven', 'Git', 'GitHub', 'Bash Scripting'],
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      icon: <FiTool />,
      title: 'Other Technologies',
      skills: ['Computer Networks', 'Linux', 'Shell Scripting', 'Playwright', 'ServiceNow', 'WebSockets', 'JWT'],
      color: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)'
    }
  ];

  const SkillCard = ({ category, index }) => (
    <motion.div 
      className="col-lg-4 col-md-6 mb-4"
      variants={itemVariants}
      whileHover={{ y: -10 }}
    >
      <div className="modern-card h-100">
        <div 
          className="card-icon"
          style={{ background: category.color }}
        >
          {category.icon}
        </div>
        <h4 className="card-title">{category.title}</h4>
        <div className="d-flex flex-wrap gap-2">
          {category.skills.map((skill, skillIndex) => (
            <motion.span
              key={skillIndex}
              className="skill-tag"
              style={{ 
                background: category.color,
                animationDelay: `${skillIndex * 0.1}s`
              }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: skillIndex * 0.05,
                duration: 0.2,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 className="section-title" variants={itemVariants}>
            Technical Skills
          </motion.h2>
          
          <div className="row skills-container">
            {skillCategories.map((category, index) => (
              <SkillCard 
                key={index} 
                category={category} 
                index={index}
              />
            ))}
          </div>
          
          <motion.div 
            className="text-center mt-5"
            variants={itemVariants}
          >
            <p className="lead text-muted">
              Constantly learning and adapting to new technologies and industry trends
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;