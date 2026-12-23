import React from 'react';
import '../assets/css/Home.css';
import profile from '../assets/images/profile.jpeg';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <section className="home">

      <div className="home-content">

        <p className="intro">Hi, I am</p>

        <h2>Ragavan Venkatesan</h2>

        <h1>
          Cloud & Full Stack Developer
        </h1>

        <p className="description">
          Associate Server Administrator with experience
          in Linux server administration, AWS cloud
          infrastructure and full-stack development.
        </p>

        <div className="home-buttons">
          <Link to="/hire-me">
    Hire Me
</Link>

          <a
            href="/Ragavan_Venkatesan_ATS_Resume.pdf"
            download="Ragavan_Venkatesan_ATS_Resume.pdf"
            className="download-btn"
        >
            Download CV
        </a>
        </div>

        <div className="stats">

          <div>
            <h3>80+</h3>
            <p>Linux Servers</p>
          </div>

          <div>
            <h3>500+</h3>
            <p>Domains Managed</p>
          </div>

          <div>
            <h3>99.9%</h3>
            <p>Server Uptime</p>
          </div>

        </div>

      </div>

      <div className="home-image">
        <img src={profile} alt="Ragavan" />
      </div>

    </section>
  );
};

export default Home;
