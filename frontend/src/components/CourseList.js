
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './CourseList.css';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/courses');
        if (!response.ok) {
          throw new Error('Failed to fetch courses');
        }

        const data = await response.json();
        console.log('Fetched courses:', data); 

        setCourses(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching courses:', err.message);
        setError('Failed to load courses');
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) return <p>Loading courses...</p>;
  if (error) return <p className="error">{error}</p>;
 


  return (
    <div className="course-list">
      <h2>Available Courses</h2>
      <div className="courses">
        {courses.length === 0 ? (
          <p>No courses available.</p>
        ) : (
          courses.map((course) => (
            <div key={course.id} className="course-card">
              <h3>{course.title}</h3>
              <img src={course.imageUrl} alt={course.title} className='cimg'/>
              <p>{course.description}</p>
             

              <Link to={`/courses/${course.id}`}>View Details</Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CourseList;
