import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './CreateCourse.css';

const InstructorCreateCourse = () => {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    imageUrl: '',
    videoUrl: '',
    referenceLink: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const token = localStorage.getItem('token');
    if (!token || !user || user.role !== 'instructor') {
      setError('Unauthorized. Only instructors can create courses.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          instructorId: user.id
        })
      });

      const data = await res.json();
      if (res.ok) {
        navigate('/courses');
      } else {
        setError(data.message || 'Something went wrong.');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to create course.');
    }
  };

  return (
    <div className="create-course-container">
      <h2>Create a New Course</h2>
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={handleSubmit} className="create-course-form">
        <input name="title" placeholder="Course Title" value={formData.title} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} rows={4} required />
        <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} required />
        <input name="imageUrl" placeholder="Image URL" value={formData.imageUrl} onChange={handleChange} />
        <input name="videoUrl" placeholder="Video URL (YouTube embed link)" value={formData.videoUrl} onChange={handleChange} />
        <input name="referenceLink" placeholder="Reference Link (Docs, Website)" value={formData.referenceLink} onChange={handleChange} />
        <button type="submit">Create Course</button>
      </form>
    </div>
  );
};

export default InstructorCreateCourse;
