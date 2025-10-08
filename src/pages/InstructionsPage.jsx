
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Profile from "../components/Profile";
import "../styles/InstructionDemo.css";

const InstructionsPage = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);
  const [language, setLanguage] = useState("English");

  const instructions = [
    "The test contains 4 sections having 100 questions.",
    "Each question has 4 options out of which only one is correct.",
    "You have to finish the test in 90 minutes.",
    "Try not to guess the answer as there is negative marking.",
    "You will be awarded 1 mark for each correct answer and 0.25 will be deducted for each wrong answer.",
    "There is no negative marking for the questions that you have not attempted.",
    "You can write this test only once. Make sure that you complete the test before you submit the test and/or close the browser."
  ];

  return (
    <div className="instructions-page-wrapper">
      {/* Header spans full width */}
      <Header title="Test Instructions" />

      <div className="instructions-content-wrapper">
        {/* Instruction content (left side) */}
        <div className="instructions-content">
          {/* General Instructions */}
          <div className="general-instruction">
            <h2>General Instructions</h2>
          
          </div>

          {/* Duration & Max Marks */}
          <div className="duration-maxmarks">
            <span className="duration">Duration: 90 minutes</span>
            <span className="maxmarks">Maximum Marks: 100</span>
          </div>

          {/* Detailed Instructions */}
          <div className="instructions-list">
            <ol>
              {instructions.map((inst, index) => (
                <li key={index}>{inst}</li>
              ))}
            </ol>
          </div>

          {/* Language Selector */}
          <div className="language-section">
            <h3>Choose Your Language</h3>
            <p className="language-note">
              Please note all questions will appear in your default language. This language can be changed for a particular question later on.
            </p>
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          </div>

          {/* Declaration */}
          <div className="declaration">
            <label>
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              I have read all the instructions carefully and have understood them. I agree not to cheat or use unfair means in this examination. I understand that using unfair means of any sort for my own or someone else's advantage will lead to my immediate disqualification. The decision of Testbook.com will be final in these matters and cannot be appealed.
            </label>
          </div>

          {/* Buttons row */}
          <div className="buttons-row">
           <button 
    className="previous-btn" 
    onClick={() => navigate("/")}  // <-- explicitly go to instruction page
  >
    Previous
  </button>
            <button
              className="begin-btn"
              disabled={!agreed}
              onClick={() => navigate("/tests")}
            >
              I am Ready to Begin Test
            </button>
          </div>
        </div>

        {/* Profile (right side) */}
        <div className="profile-sidebar">
          <Profile />
        </div>
      </div>
    </div>
  );
};

export default InstructionsPage;

