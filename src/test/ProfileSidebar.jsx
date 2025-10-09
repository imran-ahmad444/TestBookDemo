
import React, { useState } from "react";
import "../styles/ProfileSideBar.css";

const ProfileSidebar = ({ totalQuestions = 20 }) => {
  const username = "John Doe";

  const [questionStatus] = useState(
    Array.from({ length: totalQuestions }, () => "notVisited")
  );

  const [isVisible, setIsVisible] = useState(true); // sidebar visibility

  const toggleVisibility = () => setIsVisible(!isVisible);

  if (!isVisible) {
    // Show only small symbol when hidden
    return (
      <div className="profile-symbol" onClick={toggleVisibility}>
        &#x25B6; {/* Right-pointing triangle */}
      </div>
    );
  }

  return (
    <div className="profile-sidebar">
      <div className="hide-icon" onClick={toggleVisibility}>
        &#x25C0; {/* Left-pointing triangle */}
      </div>

      <div className="user-name">{username}</div>

      <div className="status-section">
        <div className="status-item answered">
          <span className="symbol">&#10003;</span> 0
        </div>
        <div className="status-item not-answered">
          <span className="symbol">&#10007;</span> 0
        </div>
        <div className="status-item marked">
          <span className="symbol">&#9873;</span> 0
        </div>
        <div className="status-item mark-answered">
          <span className="symbol">&#9998;</span> 0
        </div>
        <div className="status-item not-visited">
          <span className="symbol">&#9675;</span> {totalQuestions}
        </div>
      </div>
         <div className="other-sections">
        <div className="dummy-section">Section 1</div>
        {/* <div className="dummy-section">Section 2</div>
        <div className="dummy-section">Section 3</div> */}
      </div>

      <div className="question-navigator">
        {questionStatus.map((_, index) => (
          <div key={index} className="question-box">{index + 1}</div>
        ))}
      </div>

   

      <div className="bottom-buttons">
        <div className="option-group">
        <button className="option-box" >
       Question Paper
      </button>
       <button className="option-box" >
      Instruction
      </button>
      
          {/* <div className="option-box">Question Paper</div>
          <div className="option-box">Instruction</div> */}
        </div>
         <button className="submit-test">
      Submit Test
      </button>
        {/* <div className="submit-test">Submit Test</div> */}
      </div>
    </div>
  );
};

export default ProfileSidebar;
