
import React from 'react';
import '../assets/css/Skills.css';

const Skills = () => {

  const skillCategories = [
    {
      number: '01',
      title: 'Operating Systems',
      icon: '🐧',
      skills: [
        'Linux Administration',
        'CentOS',
        'Rocky Linux',
        'AlmaLinux'
      ]
    },
    {
      number: '02',
      title: 'Cloud Technologies',
      icon: '☁️',
      skills: [
        'AWS EC2',
        'Amazon S3',
        'AWS Route 53',
        'AWS IAM'
      ]
    },
    {
      number: '03',
      title: 'Servers & Hosting',
      icon: '🖥️',
      skills: [
        'Apache',
        'MySQL',
        'SSH',
        'Server Deployment',
        'Server Monitoring'
      ]
    },
    {
      number: '04',
      title: 'Networking & Security',
      icon: '🔐',
      skills: [
        'DNS Management',
        'DNS Records',
        'SSL Certificates',
        'Firewalls',
        'iptables',
        'IP Management'
      ]
    },
    {
      number: '05',
      title: 'Programming & Web',
      icon: '💻',
      skills: [
        'Java',
        'JavaScript',
        'React.js',
        'Spring Boot',
        'HTML',
        'CSS',
        'SQL'
      ]
    },
    {
      number: '06',
      title: 'Scripting & Tools',
      icon: '⚙️',
      skills: [
        'Bash Scripting',
        'Git',
        'Ticket Management',
        'SLA Management'
      ]
    }
  ];

  return (
    <section className="skills-section" id="skills">

      <div className="skills-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h1>My <span>Skills</span></h1>
        <h4>
          Technologies and tools I use to build,
          manage and maintain applications and infrastructure.
        </h4>
      </div>

      <div className="skills-container">

        {skillCategories.map((category) => (

          <div className="skill-card" key={category.number}>

            <div className="skill-card-top">
              <span className="skill-number">
                {category.number}
              </span>

              <span className="skill-icon">
                {category.icon}
              </span>
            </div>

            <h2>{category.title}</h2>

            <div className="skill-list">

              {category.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Skills;
