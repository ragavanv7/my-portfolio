
import React from 'react';
import '../assets/css/Experience.css';

const Experience = () => {

  const experiences = [
    {
      number: '01',
      role: 'Associate Server Administrator',
      company: 'Vintorix Private Limited',
      location: 'Chennai',
      duration: 'Aug 2025 – Jun 2026',
      type: 'Professional Experience',
      responsibilities: [
        'Administered 80+ test and production Linux servers.',
        'Managed 500+ domains, DNS records and domain registration.',
        'Monitored server health, uptime and performance, maintaining 99.9% uptime.',
        'Configured Apache web servers and MySQL databases.',
        'Managed AWS EC2, S3, Route 53 and IAM resources.',
        'Secured servers using SSH, firewalls, iptables and SSL certificates.',
        'Automated routine administration tasks using Bash scripting.',
        'Resolved server, DNS and hosting support tickets within SLA.'
      ],
      technologies: [
        'Linux',
        'AWS',
        'Apache',
        'MySQL',
        'Bash',
        'DNS',
        'Git'
      ]
    },
    {
      number: '02',
      role: 'Machine Learning Intern',
      company: 'Binary Spot Technology',
      location: 'Coimbatore',
      duration: '2024',
      type: 'Internship',
      responsibilities: [
        'Applied machine learning algorithms and models to practical use cases.',
        'Deployed machine learning models as web applications.'
      ],
      technologies: [
        'Machine Learning',
        'Python',
        'Web Applications'
      ]
    }
  ];

  return (
    <section className="experience-section">

      <div className="experience-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h1>Work <span>Experience</span></h1>
        <h4>
          My professional experience, responsibilities
          and technical contributions.
        </h4>
      </div>

      <div className="experience-timeline">

        {experiences.map((exp) => (

          <div className="experience-card" key={exp.number}>

            <div className="experience-number">
              {exp.number}
            </div>

            <div className="experience-content">

              <div className="experience-top">

                <span className="experience-type">
                  {exp.type}
                </span>

                <span className="experience-date">
                  {exp.duration}
                </span>

              </div>

              <h2>{exp.role}</h2>

              <h3>{exp.company}</h3>

              <p className="experience-location">
                📍 {exp.location}
              </p>

              <ul>
                {exp.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>

              <div className="experience-tech">

                {exp.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Experience;
