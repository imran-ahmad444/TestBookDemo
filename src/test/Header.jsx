import React, { useEffect, useState } from "react";
import   '../styles/HeaderTest.css';

const Header = ({ examName = "Mock Test", duration = 1800 }) => {
  const [timeLeft, setTimeLeft] = useState(duration); // in seconds
  const [isFullScreen, setIsFullScreen] = useState(false);

  // Countdown logic
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time as mm:ss
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // Fullscreen toggle
  const toggleFullScreen = () => {
    if (!isFullScreen) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullScreen(!isFullScreen);
  };

  return (
    <header className="header">
      <div className="exam-name">{examName}</div>

      <div className="timer">
        Section Time: <span>{formatTime(timeLeft)}</span>
      </div>

      <button className="fullscreen-btn" onClick={toggleFullScreen}>
        {isFullScreen ? "Exit Full Screen" : "Enter Full Screen"}
      </button>
    </header>
  );
};

export default Header;
