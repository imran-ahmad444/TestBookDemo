// import React, { useState } from "react";
// import "../styles/ProfileSideBar.css";

// const ProfileSidebar = ({ totalQuestions = 20 }) => {
//   const username = "John Doe";

//   const [status, setStatus] = useState({
//     answered: 3,
//     notAnswered: 4,
//     marked: 2,
//     markAndAnswered: 1,
//     notVisited: 1,
//   });

//   const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);
//   const dummySections = ["Section 1", "Section 2", "Section 3"];

//   return (
//     <div className="profile-sidebar">
//       {/* Username */}
//       <div className="user-name">{username}</div>

//       {/* Status Section */}
//       <div className="status-section">
//         <div className="status-item answered">
//           <span className="symbol">&#10003;</span> {status.answered}
//         </div>
//         <div className="status-item not-answered">
//           <span className="symbol">&#10007;</span> {status.notAnswered}
//         </div>
//         <div className="status-item marked">
//           <span className="symbol">&#9873;</span> {status.marked}
//         </div>
//         <div className="status-item mark-answered">
//           <span className="symbol">&#9998;</span> {status.markAndAnswered}
//         </div>
//         <div className="status-item not-visited">
//           <span className="symbol">&#9675;</span> {status.notVisited}
//         </div>
//       </div>

//       {/* Other Sections */}
//       <div className="other-sections">
//         {dummySections.map((sec, i) => (
//           <div key={i} className="dummy-section">{sec}</div>
//         ))}
//       </div>

//       {/* Question Navigator */}
//       <div className="question-navigator">
//         {questions.map((q) => (
//           <div key={q} className="question-box">{q}</div>
//         ))}
//       </div>

//       {/* Bottom Buttons */}
//       <div className="bottom-buttons">
//         <div className="option-box">Question Paper</div>
//         <div className="option-box">Instructions</div>
//         <div className="submit-test">Submit Test</div>
//       </div>
//     </div>
//   );
// };

// export default ProfileSidebar;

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

      <div className="question-navigator">
        {questionStatus.map((_, index) => (
          <div key={index} className="question-box">{index + 1}</div>
        ))}
      </div>

      <div className="other-sections">
        <div className="dummy-section">Section 1</div>
        <div className="dummy-section">Section 2</div>
        <div className="dummy-section">Section 3</div>
      </div>

      <div className="bottom-buttons">
        <div className="option-group">
          <div className="option-box">Question Paper</div>
          <div className="option-box">Instruction</div>
        </div>
        <div className="submit-test">Submit Test</div>
      </div>
    </div>
  );
};

export default ProfileSidebar;
