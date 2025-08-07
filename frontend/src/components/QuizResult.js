
import React, { useEffect, useState } from 'react';
import './QuizResult.css';
import { Link } from 'react-router-dom';

const QuizResult = () => {
  const [result, setResult] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('quizResult');
    if (stored) {
      setResult(JSON.parse(stored));
    }
  }, []);

  if (!result) return <p>Loading result...</p>;

  return (
    <div className="result-container">
      <h2>Quiz Result</h2>
      <p><strong>Quiz:</strong> {result.quizTitle}</p>
      <p><strong>Score:</strong> {result.score} / {result.total}</p>

      {result.passed ? (
        <div className="certificate-box">
          <p> Congratulations! You passed and earned a certificate.</p>
        </div>
      ) : (
        <p> You didn't pass. Try again!</p>
      )}

      <Link to="/dashboard">
        <button className="dashboard-btn">Back to Dashboard</button>
      </Link>
    </div>
  );
};

export default QuizResult;
