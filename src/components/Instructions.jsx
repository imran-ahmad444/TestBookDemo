import React from "react";
import   '../styles/InstructionPage.css';

const Instructions = () => {
  return (
    <div className="instructions-container">
      <h2>General Instructions</h2>

      <ol>
        <li>
          The clock will be set at the server. The countdown timer at the top
          right corner of the screen will display the remaining time available
          for you to complete the examination.
        </li>

        <li>
          The Question Palette displayed on the right side of the screen will
          show the status of each question using one of the following symbols:
          <ul>
            <li>🟦 Not visited</li>
            <li>🟥 Not answered</li>
            <li>🟩 Answered</li>
            <li>🟪 Marked for review</li>
          </ul>
        </li>

        <li>
          You can click on the question number to move directly to that
          question.
        </li>

        <li>
          You must click on <b>Save & Next</b> to save your answer and go to the
          next question.
        </li>

        <li>
          To change your answer, simply click on another option and click{" "}
          <b>Save & Next</b>.
        </li>

        <li>
          The <b>Mark for Review & Next</b> button allows you to mark a question
          for later review. If you select an answer before marking, that answer
          will be saved.
        </li>

        <li>
          You can navigate between questions using the question numbers or
          navigation buttons.
        </li>

        <li>
          After the exam duration ends, your answers will be automatically
          submitted.
        </li>

        <li>
          Please do not press any key on your keyboard during the test. Doing so
          may lock your screen.
        </li>

        <li>
          The system automatically saves your progress periodically. Do not
          close the browser window during the exam.
        </li>
      </ol>
    </div>
  );
};

export default Instructions;
