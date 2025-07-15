import React, { useState } from "react";
import "./AboutUs.css";

const AboutUs = () => {
  const [activeFaq, setActiveFaq] = useState(null); // track active FAQ

  const faqs = [
    {
      id: "01",
      question: "How can I upload My Resume?",
      answer:
        'You can upload your resume by creating an account and navigating to your profile dashboard. There, you will find an "Upload CV" button. Click it, select your file (PDF or DOC format), and save your changes. Your resume will then be visible to employers.',
    },
    {
      id: "02",
      question: "How do I search for jobs on the portal?",
      answer:
        'Go to the homepage and use the search bar at the top. Enter keywords like job title or company, select your desired location and category, then click the "Search Job" button. You will see a list of matching job openings.',
    },
    {
      id: "03",
      question: "How do employers contact me for interview ?",
      answer:
        "Once your profile and resume are uploaded, employers can view them. If you are shortlisted, they will contact you via the email or phone number provided in your profile. Make sure your contact details are accurate and up to date.",
    },
    {
      id: "04",
      question: "Are there any fees for using the job portal ?",
      answer:
        "No, using the job portal is completely free for job seekers. You can search, apply, and receive interview calls without paying any fees.",
    },
    {
      id: "05",
      question:
        "Is there any option for the candidate can get updates about the new job postings ?",
      answer:
        "Yes! After signing in, you can enable email notifications for job alerts based on your preferences. You’ll get updates whenever new relevant jobs are posted.",
    },
  ];

  const toggleFaq = (id) => {
    setActiveFaq((prev) => (prev === id ? null : id)); // toggle logic
  };

  return (
    <section className="about-us">
      <div className="container">
        <div className="about-header">
          <h1>Shiv Aurica is transforming the way hiring happens</h1>
          <p>
            We’re redefining how companies discover talent and how individuals
            find careers they love. Our platform bridges the gap between skills
            and opportunity through smart, human-first hiring solutions
          </p>
        </div>

        <div className="mission-section">
          <div className="mission-image">
            <img src="/images/Rectangle6122.png" alt="Our Mission" />
          </div>
          <div className="mission-content">
            <h1>Our Mission</h1>
            <h3>Empowering Careers. Enabling Growth</h3>
            <p>
              At Shivaurica, our mission is to empower job seekers and employers
              with a seamless, effective hiring experience. We’re committed to
              connecting the right people with the right roles—faster, smarter,
              and with a personal touch
            </p>
          </div>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((faq) => (
              <div key={faq.id} className="faq-item">
                <div className="faq-question" onClick={() => toggleFaq(faq.id)}>
                  <span className="faq-number">{faq.id}</span>
                  <h3>{faq.question}</h3>
                  <button className="expand-btn">
                    {activeFaq === faq.id ? "−" : "+"}
                  </button>
                </div>
                {activeFaq === faq.id && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
