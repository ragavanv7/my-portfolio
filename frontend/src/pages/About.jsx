
import React from 'react';
import '../assets/css/About.css';

const About = () => {
  return (
    <section className="about-section" id="about">

      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h1>About <span>Me</span></h1>
      </div>

      <div className="about-container">

        {/* Left side */}
        <div className="about-left">

          <div className="about-card">
            <h2>Who Am I?</h2>

            <p>
              I am Ragavan Venkatesan, an Associate Server
              Administrator with approximately one year of
              experience in Linux server administration,
              cloud infrastructure and server management.
            </p>

            <p>
              I have hands-on experience managing Linux
              servers, configuring DNS records, maintaining
              domains, monitoring server performance and
              troubleshooting infrastructure-related issues.
            </p>

            <p>
              Along with system administration, I have
              practical knowledge of full-stack development
              using React, Java, Spring Boot and MySQL.
              I enjoy learning new technologies and building
              reliable web applications.
            </p>

          </div>

        </div>

        {/* Right side */}
        <div className="about-right">

          <div className="about-info">
            <h3>01</h3>
            <div>
              <h4>Professional Experience</h4>
              <p>Associate Server Administrator</p>
              <span>Vintorix Private Limited</span>
            </div>
          </div>

          <div className="about-info">
            <h3>02</h3>
            <div>
              <h4>Linux Administration</h4>
              <p>80+ Linux Servers</p>
              <span>CentOS, Rocky Linux, AlmaLinux</span>
            </div>
          </div>

          <div className="about-info">
            <h3>03</h3>
            <div>
              <h4>Domain Management</h4>
              <p>500+ Domains</p>
              <span>DNS, AWS Route 53, GoDaddy</span>
            </div>
          </div>

          <div className="about-info">
            <h3>04</h3>
            <div>
              <h4>Cloud Technologies</h4>
              <p>AWS Cloud</p>
              <span>EC2, S3, Route 53, IAM</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
