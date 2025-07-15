import React from "react";
import "./CareerAdvice.css";

const CareerAdvice = () => {
  const articles = [
    {
      title: "What is BTech, Full Form, Course Details & Career Scope ",
      image: "/images/Blog1.jpg",
    },
    {
      title: "What is Management, Deffination, Functions, Skills and job Roles",
      image: "/images/Blog2.png",
    },
    {
      title: "How to write a joining Letter: Format, Example and Free Template",
      image: "/images/Blog3.png",
    },
  ];

  return (
    <section className="career-advice">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title-advice">Top Career Advice, News & articles </h2>
          {/* <button className="view-all-btn">View all articles →</button> */}
        </div>

        <div className="articles-grid">
          {articles.map((article, index) => (
            <div key={index} className="article-card">
              <div className="article-image">
                <img src={article.image} alt={article.title} />
              </div>
              <div className="article-content">
                <h3 className="article-title">{article.title}</h3>
                <button className="read-more-btn">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerAdvice;
