
import React from 'react';
import '../assets/css/Projects.css';

const Projects = () => {

  const projects = [
    {
      number: '01',
      title: 'Life Insurance Portal',
      category: 'Full Stack Development',
      description:
        'Developed a full-stack web application that allows users to apply for life insurance online. Implemented application workflows and features across frontend and backend components.',
      technologies: ['React', 'Java', 'Spring Boot', 'SQL'],
      icon: '🛡️'
    },
    {
      number: '02',
      title: 'Online College Admission Portal',
      category: 'Full Stack Development',
      description:
        'Developed a web application that enables students to apply for college admission online with application workflows and frontend-backend integration.',
      technologies: ['React', 'Java', 'Spring Boot', 'SQL'],
      icon: '🎓'
    },
    {
      number: '03',
      title: 'E-Book Management System',
      category: 'Backend Development',
      description:
        'Developed a backend application for managing book sales and supporting book management and sales-related operations.',
      technologies: ['Backend Development', 'Java', 'SQL'],
      icon: '📚'
    },
    {
      number: '04',
      title: 'Gym Registration Website',
      category: 'Frontend Development',
      description:
        'Designed and developed a responsive college gym registration website using Figma designs, HTML and CSS.',
      technologies: ['HTML', 'CSS', 'Figma'],
      icon: '💪'
    }
  ];

  return (
    <section className="projects-section" id="projects">

      <div className="projects-heading">
        <p>MY RECENT WORK</p>
        <h1>My <span>Projects</span></h1>
        <h4>
          A collection of projects demonstrating my
          development skills and technical knowledge.
        </h4>
      </div>

      <div className="projects-container">

        {projects.map((project) => (

          <div className="project-card" key={project.number}>

            <div className="project-card-header">

              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                {project.icon}
              </span>

            </div>

            <span className="project-category">
              {project.category}
            </span>

            <h2>{project.title}</h2>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-technologies">

              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Projects;
