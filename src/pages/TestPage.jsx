
import React from "react";
import Header from "../test/Header"; 
import SectionBar from "../test/SectionBar";
import TestInfoBar from "../test/TestInfoBar";
import ProfileSidebar from "../test/ProfileSidebar";
import TestFooter from "../test/TestFooter";
import QuestionNavigator from "../test/QuestionNavigator";
import '../styles/TestPage.css'

const TestPage = () => {
  const handleMarkNext = () => alert("Mark for Review & Next clicked");
  const handleClear = () => alert("Clear Response clicked");
  const handleSubmitSection = () => alert("Submit Section clicked");
  const handleSaveNext = () => alert("Save & Next clicked");

  return (
    <div className="test-page">
      {/* Header */}
      <Header examName="React Practice Test" duration={3600} />

      {/* Section Bar */}
      <SectionBar />

      {/* Test Info Bar */}
      <TestInfoBar />

      {/* Main content + sidebar */}
      <div className="test-main-content">
        {/* Left content area (question area) */}
        <div className="main-area">
          {/* Questions/content */}
          <div className="question-area">
            {/* <p>Question content goes here...</p>
            <p>More questions...</p> */}
          
          </div>

          {/* Footer at bottom of left content */}
          <TestFooter
            onMarkNext={handleMarkNext}
            onClear={handleClear}
            onSubmitSection={handleSubmitSection}
            onSaveNext={handleSaveNext}
          />
        </div>

        {/* Right Sidebar */}
        <ProfileSidebar />
      </div>
    </div>
  );
};

export default TestPage;
