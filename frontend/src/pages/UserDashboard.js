import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import jsPDF from 'jspdf';
import './UserDashboard.css';

function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const storedResult = JSON.parse(localStorage.getItem('quizResult'));
    if (storedResult?.passed) {
      setPassed(true);
    }
  }, []);

  const handleDownloadCertificate = () => {
    const doc = new jsPDF();
    doc.text('Certificate of Completion', 20, 20);
    doc.text(`Awarded to: ${user?.name || 'Student'}`, 20, 30);
    doc.save('certificate.pdf');
  };

  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      {user ? (
        <>
          <p>Welcome, {user.name}</p>
          <p>Completed Courses: {passed ? 1 : 0}</p>
          {passed && (
            <button className="certificate-button" onClick={handleDownloadCertificate}>
              Download Certificate
            </button>
          )}
        </>
      ) : (
        <p>Please log in to view your dashboard.</p>
      )}
    </div>
  );
}

export default UserDashboard;
