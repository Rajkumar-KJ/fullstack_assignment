
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './QuizPopup.css';

const QuizPopup = ({ quiz }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };


  
  const handleSubmit = () => {
    setSubmitted(true);

    const totalQuestions = quiz.questions.length;
    let correct = 0;

    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        correct += 1;
      }
    });

    const passed = correct >= 3; 

    const result = {
      score: correct,
      total: totalQuestions,
      passed,
    };

    localStorage.setItem('quizResult', JSON.stringify(result));
    navigate('/Qresult', { state: result });
  };

  return (
    <div className="quiz-popup">
      <h2>{quiz.title}</h2>
      {quiz.questions.map((question, index) => (
        <div key={question.id} className="question-block">
          <p>
            {index + 1}. {question.questionText}
          </p>
          {question.options.map((option, i) => (
            <label key={i} className="option-label">
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option}
                onChange={() => handleChange(question.id, option)}
                checked={answers[question.id] === option}
                disabled={submitted}
              />
              {option}
            </label>
          ))}
          {submitted && (
            <p className="feedback">
              {answers[question.id] === question.correctAnswer
                ? ' Correct'
                : ` Incorrect (Correct: ${question.correctAnswer})`}
            </p>
          )}
        </div>
      ))}
      {!submitted ? (
        <button className="submit-btn" onClick={handleSubmit}>
          Submit Quiz
        </button>
      ) : (
        <button className="disabled-btn" disabled>
          Quiz Submitted
        </button>
      )}
    </div>
  );
};



export default QuizPopup;
