import React, { useEffect, useRef, useState } from "react";
import "./JobCategories.css";

const JobCategories = () => {
  const [visibleCards, setVisibleCards] = useState(Array(8).fill(false));
  const cardsRef = useRef([]);

  const categories = [
    {
      title: "Technology & Development",
      count: "357 open position",
      icon: "/images/data-management.png",
    },
    {
      title: "Design & Creative",
      count: "407 open course",
      icon: "/images/web-design.png",
    },
    {
      title: "Marketing & Sales",
      count: "284 open service",
      icon: "/images/ads.png",
    },
    {
      title: "Writing & Translation",
      count: "407 open position",
      icon: "/images/copy-writing.png",
    },
    {
      title: "Business & Finance",
      count: "284 open service",
      icon: "/images/hand.png",
    },
    {
      title: "Customer Service & Support",
      count: "687 open position",
      icon: "/images/support.png",
    },
    {
      title: "Education & Training",
      count: "357 open course",
      icon: "/images/graduation-cap.png",
    },
    {
      title: "Healthcare & Wellness",
      count: "687 open position",
      icon: "/images/healthcare.png",
    },
    {
      title: "Engineering & Architecture",
      count: "687 open position",
      icon: "/images/worker.png",
    },
    {
      title: "Logistics & Manufacturing",
      count: "687 open position",
      icon: "/images/logistics.png",
    },
    {
      title: "Media & Entertainment",
      count: "687 open position",
      icon: "/images/social-media.png",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cardsRef.current.indexOf(entry.target);
          if (entry.isIntersecting && index !== -1) {
            setVisibleCards((prev) => {
              const updated = [...prev];
              updated[index] = true;
              return updated;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="job-categories">
      <div className="container">
        <div className="section-header-jobcatagory">
          <h1 className="section-title-jobcatagory">Popular job Categories</h1>
        </div>
        <div className="categories-grid">
          {categories.map((category, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className={`category-card ${
                visibleCards[index] ? "animate" : "hidden"
              }`}
            >
              <div className="category-icon">
                <img src={category.icon} alt={category.title} />
              </div>
              <div className="category-content">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-count">{category.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JobCategories;
