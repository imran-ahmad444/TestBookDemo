// import React from "react";
// import "../styles/QuestionNavigator.css";

// const QuestionNavigator = ({ totalQuestions = 20 }) => {
//   const questions = Array.from({ length: totalQuestions }, (_, i) => i + 1);

//   return (
//     <div className="question-navigator">
//       {questions.map((q) => (
//         <div key={q} className="question-box">
//           {q}
//         </div>
//       ))}
//     </div>
//   );
// };

// export default QuestionNavigator;

import React, { useEffect, useState } from "react";
import "../styles/QuestionNavigator.css";

const QuestionNavigator = () => {
  const [questions, setQuestions] = useState([]);

  // Simulate fetching questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      // Here you would normally call your API:
      // const res = await fetch("http://localhost:5000/api/questions");
      // const data = await res.json();
      // setQuestions(data);

      // Simulating backend response
      const dummyQuestions = [
        { id: 1, text: "What is 2 + 2?" },
        { id: 2, text: "Capital of India?" },
        { id: 3, text: "Largest planet in Solar System?" },
        { id: 4, text: "Who wrote the Ramayana?" },
        { id: 5, text: "Speed of light is?" },
        { id: 6, text: "Which gas is used for respiration?" },
        { id: 7, text: "Current President of India?" },
        { id: 8, text: "HTML stands for?" },
        { id: 9, text: "CSS is used for?" },
        { id: 10, text: "React is a ____ library." },
      ];

      setTimeout(() => setQuestions(dummyQuestions), 800);
    };

    fetchQuestions();
  }, []);

  return (
    <div className="question-navigator">
      {questions.length === 0 ? (
        <p className="loading-text">Loading questions...</p>
      ) : (
        <div className="questions-grid">
          {questions.map((q) => (
            <div key={q.id} className="question-box">
              {q.id}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuestionNavigator;


