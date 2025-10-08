import React from "react";
import   '../styles/ActionButtons.css';
import { useNavigate } from "react-router-dom";


const ActionButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="action-buttons">
      <button className="btn go-to-test" onClick={() => navigate("/test")}>
        ← Go to Tests
      </button>
      <button className="btn next-btn" onClick={() => navigate("/test")}>
        Next →
      </button>
    </div>
  );
};

export default ActionButtons;

