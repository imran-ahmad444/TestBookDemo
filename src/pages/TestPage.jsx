// import React from "react";
// import Header from "../test/Header"; 
// import SectionBar from "../test/SectionBar";// ✅ import your Header component
// import TestInfoBar from "../test/TestInfoBar";
// import ProfileSidebar from "../test/ProfileSidebar";
// import TestFooter from "../test/TestFooter";
// // import QuestionNavigator from "../test/QuestionNavigator";
// // import TestOptions from "../test/TestOptions";

// const TestPage = () => {
//   const handleMarkNext = () => console.log("Mark for Review & Next clicked");
//   const handleClear = () => console.log("Clear Response clicked");
//   const handleSubmitSection = () => console.log("Submit Section clicked");
//   const handleSaveNext = () => console.log("Save & Next clicked");
//   return (
//     <div className="test-page">
//       <Header examName="React Practice Test" duration={3600} />
//       <SectionBar />
//       <TestInfoBar />

//       <div className="test-main-content">
//         {/* Left/Main Content Area */}
//         <div className="main-area">
//           {/* <QuestionNavigator totalQuestions={20} />
//           <TestOptions /> */}
//             {/* Footer */}
        
//         </div>

//         {/* Right Sidebar */}
//         <ProfileSidebar />
        
//       </div>
      
     
//     </div>
//   );
// };

// export default TestPage;

import React from "react";
import Header from "../test/Header"; 
import SectionBar from "../test/SectionBar";
import TestInfoBar from "../test/TestInfoBar";
import ProfileSidebar from "../test/ProfileSidebar";
import TestFooter from "../test/TestFooter";
import '../styles/TestPage.css'

const TestPage = () => {
  const handleMarkNext = () => console.log("Mark for Review & Next clicked");
  const handleClear = () => console.log("Clear Response clicked");
  const handleSubmitSection = () => console.log("Submit Section clicked");
  const handleSaveNext = () => console.log("Save & Next clicked");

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
            <p>Question content goes here...</p>
            <p>More questions...</p>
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
