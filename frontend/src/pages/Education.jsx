
import React from 'react';
import '../assets/css/Education.css';

const Education = () => {

  const education = [
    {
      number: '01',
      degree: 'B.E. Computer Science & Engineering',
      institution: 'Sri Krishna College of Technology',
      location: 'Coimbatore',
      year: '2021 – 2025',
      result: 'CGPA: 7.8'
    },
    {
      number: '02',
      degree: 'Higher Secondary (12th)',
      institution: "St. Joseph's Matric Higher Secondary School",
      location: 'Vellore',
      year: '2018 – 2021',
      result: '88.7%'
    },
    {
      number: '03',
      degree: 'Secondary School (10th)',
      institution: "St. Joseph's Matric Higher Secondary School",
      location: 'Vellore',
      year: 'Completed',
      result: '80.6%'
    }
  ];

  const certifications = [
    {
      number: '01',
      name: 'Java Programming',
      provider: 'Great Learning',
      icon: '☕'
    },
    {
      number: '02',
      name: 'Effective Learning',
      provider: 'NPTEL',
      icon: '📘'
    },
    {
      number: '03',
      name: 'Introduction to Cyber Security',
      provider: 'Cisco',
      icon: '🔐'
    }
  ];

  return (
    <section className="education-section">

      {/* Education */}

      <div className="education-heading">
        <p>MY ACADEMIC BACKGROUND</p>
        <h1>Education & <span>Certifications</span></h1>
        <h4>
          My academic qualifications and professional certifications.
        </h4>
      </div>

      <div className="education-block">

        <h2 className="education-subheading">
          <span>01.</span> Education
        </h2>

        <div className="education-timeline">

          {education.map((item) => (

            <div className="education-card" key={item.number}>

              <div className="education-number">
                {item.number}
              </div>

              <div className="education-content">

                <span className="education-year">
                  {item.year}
                </span>

                <h3>{item.degree}</h3>

                <h4>{item.institution}</h4>

                <p>{item.location}</p>

                <span className="education-result">
                  {item.result}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>

      {/* Certifications */}

      <div className="certification-block">

        <h2 className="education-subheading">
          <span>02.</span> Certifications
        </h2>

        <div className="certification-container">

          {certifications.map((cert) => (

            <div className="certification-card" key={cert.number}>

              <div className="certification-top">
                <span>{cert.number}</span>
                <span className="certification-icon">
                  {cert.icon}
                </span>
              </div>

              <h3>{cert.name}</h3>

              <p>Issued by</p>

              <h4>{cert.provider}</h4>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Education;
