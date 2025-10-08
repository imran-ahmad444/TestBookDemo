import React, { useState, useEffect } from "react";
import "../styles/TestInfoBar.css";

const TestInfoBar = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [language, setLanguage] = useState("English");
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showReportDropdown, setShowReportDropdown] = useState(false);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };

  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
  };

  const toggleReportDropdown = () => {
    setShowReportDropdown(!showReportDropdown);
  };

  const selectLanguage = (lang) => {
    setLanguage(lang);
    setShowLanguageDropdown(false);
  };

  return (
    <div className="test-info-bar">
      {/* Leftmost Question Number */}
      <div className="question-number">Question Number:{currentQuestion}</div>

      {/* Right side items */}
      <div className="right-items">Marks:
        {/* Marks */}
        <div className="info-box marks-box">
          <span className="positive">+1</span>
          <span className="negative">-0.25</span>
        </div>

        {/* Time */}
        <div className="info-box time-box">Time: {formatTime(timeElapsed)}</div>

        {/* View */}
        <div className="info-box dropdown">
          <span onClick={toggleLanguageDropdown}>View: {language}</span>
          {showLanguageDropdown && (
            <div className="dropdown-menu">
              <div onClick={() => selectLanguage("English")}>English</div>
              <div onClick={() => selectLanguage("Hindi")}>Hindi</div>
            </div>
          )}
        </div>

        {/* Report */}
        <div className="info-box dropdown">
          <span onClick={toggleReportDropdown}>Report</span>
          {showReportDropdown && (
            <div className="dropdown-menu">
              <div>Wrong Question</div>
              <div>Formatting Issue</div>
              <div>Others</div>
              <div>Wrong Translation</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestInfoBar;
