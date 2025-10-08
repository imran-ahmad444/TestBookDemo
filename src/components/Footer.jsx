import React from "react";
import   '../styles/Footer.css';

const Footer = () => {
  const handleStartTest = () => {
    alert("Redirecting to test page...");
  };

  const handleNext = () => {
    alert("Going to next page...");
  };

  return (
    <footer className="footer">
      <button className="btn left-btn" onClick={handleStartTest}>Start Test</button>
      <button className="btn right-btn" onClick={handleNext}>Next</button>
    </footer>
  );
};

export default Footer;
