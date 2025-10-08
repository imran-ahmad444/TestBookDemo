import React from "react";
import "../styles/QuestionNavigator.css";

const QuestionNavigator = ({ totalQuestions = 20 }) => {
  const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);

  return (
    <div className="question-navigator">
      {questions.map((q) => (
        <div key={q} className="question-box">
          {q}
        </div>
      ))}
    </div>
  );
};

export default QuestionNavigator;
