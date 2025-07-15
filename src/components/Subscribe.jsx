import React, { useState } from "react";
import "./Subscribe.css";

const Subscribe = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simple validation
    if (!email || !email.includes("@")) {
      setMessage("Please enter a valid email address");
      setIsError(true);
      setIsSubmitting(false);
      return;
    }

    try {
      // Here you would typically make an API call to your backend
      // For demonstration, we'll just simulate it
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setMessage("Thank you for subscribing!");
      setIsError(false);
      setEmail("");

      // Clear the message after 5 seconds
      setTimeout(() => {
        setMessage("");
      }, 5000);
    } catch (error) {
      setMessage("Something went wrong. Please try again later.");
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Flash message toast */}
      {message && (
        <div className={`flash-toast ${isError ? "error" : "success"}`}>
          {message}
          <button
            className="flash-close"
            onClick={() => setMessage("")}
            aria-label="Close notification"
          >
            &times;
          </button>
        </div>
      )}

      <section className="subscribe">
        <div className="container">
          <div className="subscribe-content">
            <h2 className="section-title-subscribe">
              Subscribe to get info about <br /> the world of job
            </h2>

            <form className="subscribe-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="email-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  className="subscribe-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Subscribing..." : "Subscribe Now"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Subscribe;
