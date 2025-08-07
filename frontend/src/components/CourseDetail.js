import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './CourseDetail.css';
import QuizPopup from '../components/QuizPopup';

const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [resultMessage, setResultMessage] = useState('');

  useEffect(() => {
    const fetchCourseAndQuiz = async () => {
      setLoading(true);
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Authentication required.');
        setLoading(false);
        return;
      }

      try {
      
        const courseRes = await fetch(`http://localhost:5000/api/courses/${id}`, {
          headers: { Authorization: `Bearer ${token}` } // Send JWT
        });
        if (!courseRes.ok) throw new Error('Failed to fetch course.');
        const courseData = await courseRes.json();
        setCourse(courseData);

      
        const firstLessonId = courseData.Modules[0]?.Lessons[0]?.id;
        
        if (firstLessonId) {
          
            const quizRes = await fetch(`http://localhost:5000/api/lessons/${firstLessonId}/quiz`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (quizRes.ok) {
                const quizData = await quizRes.json();
                setQuiz(quizData);
            } else {
                console.warn('No quiz found for this lesson.');
                setQuiz(null);
            }
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err.message || 'Could not load course details.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourseAndQuiz();
  }, [id]);

  const handleQuizSubmit = async (answers) => {
    const token = localStorage.getItem('token');
    if (!token || !user) return;

    try {
      const res = await fetch(`http://localhost:5000/api/quizzes/${quiz.id}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ answers, userId: user.id })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Submission failed.');

      const total = quiz.Questions.length;
      const passMark = 3;
      const passed = data.score >= passMark;

      setResultMessage(
        passed
          ? `Congratulations! You passed with ${data.score} out of ${total}.`
          : `You scored ${data.score} out of ${total}. Minimum ${passMark} required to pass.`
      );

      setShowQuiz(false);
    } catch (err) {
      console.error('Quiz submission error:', err);
      setResultMessage('Failed to submit quiz. Please try again.');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error-msg">{error}</p>;
  if (!course) return <p>Course not found.</p>;

  return (
    <div className="course-details-container">
      <h2>{course.title}</h2>
      <p><strong>Description:</strong> {course.description}</p>
      {course.Modules && course.Modules.map(module => (
        <div key={module.id} className="module-section">
          <h3>{module.title}</h3>
          {module.Lessons.map(lesson => (
            <div key={lesson.id} className="lesson-section">
              <h4>{lesson.title}</h4>
              <p>{lesson.content}</p>
              {lesson.videoUrl && (
                <iframe
                  width="100%"
                  height="315"
                  src={lesson.videoUrl}
                  title={lesson.title}
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          ))}
        </div>
      ))}

      {quiz && (
        <button className="take-quiz-btn" onClick={() => setShowQuiz(true)}>
          Take Quiz
        </button>
      )}

      {showQuiz && quiz && (
        <QuizPopup
          quiz={{ title: quiz.title, questions: quiz.Questions }}
          onClose={() => setShowQuiz(false)}
          onSubmit={handleQuizSubmit}
        />
      )}

      {resultMessage && <p className="quiz-result-message">{resultMessage}</p>}
    </div>
  );
};

export default CourseDetails;