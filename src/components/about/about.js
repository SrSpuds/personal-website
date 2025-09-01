import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import './about.css';

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h1 className="about-title">
              Hi, I'm <span className="highlight">{personal.name}</span>
            </h1>
            <p className="about-subtitle">{personal.title}</p>
            <p className="about-bio">{personal.bio}</p>
            <div className="about-links">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                GitHub
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                LinkedIn
              </a>
            </div>
          </div>
          <div className="about-image">
            <img src="/images/profile.jpg" alt={personal.name} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;