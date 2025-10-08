import React from "react";
import Header from "../components/Header";
import Instructions from "../components/Instructions";
import Profile from "../components/Profile";
import ActionButtons from "../components/ActionButtons";
import "../App.css";

const InstructionPage = () => {
  return (
    <div className="app-container">
      <Header />
      <div className="main-body">
        <div className="instructions-wrapper">
          <div className="instructions-scroll">
            <Instructions />
            <ActionButtons />
          </div>
        </div>
        <Profile />
      </div>
    </div>
  );
};

export default InstructionPage;
