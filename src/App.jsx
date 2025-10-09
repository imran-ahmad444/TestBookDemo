
import { BrowserRouter as Router } from "react-router-dom";
import React from "react";
import { Routes, Route } from "react-router-dom";
import InstructionPage from "./pages/InstructionPage";
import InstructionsPage from "./pages/InstructionsPage";

import TestPage from "./pages/TestPage";

const App = () => {
  return (
    


 <Routes>
      <Route path="/" element={<InstructionPage />} />
      {/* <Route path="/InstructionsPage" element={<InstructionsPage />} /> */}
     
      <Route path="/test" element={<InstructionsPage />} />
       <Route path="/tests" element={<TestPage />} />
    </Routes>


   
  );
};

export default App;

