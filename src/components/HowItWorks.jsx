import React, { useEffect, useRef } from 'react';
import './HowItWorks.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faFileAlt, faSearch, faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const stepRefs = useRef([]);

  const steps = [
    {
      icon: <FontAwesomeIcon icon={faUser} />,
      title: 'Create Account',
      description: 'Sign up and complete your profile to get started',
      link: '/contact' // only first step clickable
    },
    {
      icon: <FontAwesomeIcon icon={faFileAlt} />,
      title: 'Upload Resume',
      description: 'Add your resume to apply for desired positions',
      link: '/upload-cv'
    },
    {
      icon: <FontAwesomeIcon icon={faSearch} />,
      title: 'Find Jobs',
      description: 'Search and apply for jobs that match your skills',
      link: '/hot-jobs'
    },
    {
      icon: <FontAwesomeIcon icon={faPaperPlane} />,
      title: 'Apply Jobs',
      description: 'Submit applications to your chosen opportunities',
      link: '/hot-jobs'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-step');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.3 }
    );

    stepRefs.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="how-it-works">
      <div className="container-howitworks">
        <div className="title-wrapper">
          <h2 className="section-title-howotworks">Launch Your Career in 4 Easy Steps</h2>
        </div>
        <div className="steps-container">
          {steps.map((step, index) => {
            const stepElement = (
              <div
                ref={el => (stepRefs.current[index] = el)}
                className={`step-item delay-${index}`}
              >
                <div className="step-icon">{step.icon}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                {index < steps.length - 1 && <div className="step-arrow">→</div>}
              </div>
            );

            return step.link ? (
              <Link
                to={step.link}
                key={index}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                {stepElement}
              </Link>
            ) : (
              <div key={index}>{stepElement}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
