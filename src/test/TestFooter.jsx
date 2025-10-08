import React from "react";
import "../styles/TestFooter.css";

const TestFooter = ({
  onMarkNext,
  onClear,
  onSubmitSection,
  onSaveNext,
}) => {
  return (
    <div className="test-footer">
      <button className="footer-btn mark-next" onClick={onMarkNext}>
        Mark for Review & Next
      </button>
      <button className="footer-btn clear-response" onClick={onClear}>
        Clear Response
      </button>
      <button className="footer-btn submit-section" onClick={onSubmitSection}>
        Submit Section
      </button>
      <button className="footer-btn save-next" onClick={onSaveNext}>
        Save & Next
      </button>
    </div>
  );
};

export default TestFooter;
