import React from "react";
import "../styles/SectionBar.css";

const SectionBar = () => {
  const sections = ["Quantitative Aptitude", "Reasoning", "English", "GK"];

  return (
    <div className="section-bar">
      {sections.map((section, index) => (
        <span key={index}>{section}</span>
      ))}
    </div>
  );
};

export default SectionBar;
