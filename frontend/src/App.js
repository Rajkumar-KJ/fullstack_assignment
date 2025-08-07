import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import CourseList from './components/CourseList';
import CourseDetails from './components/CourseDetail';
import UserDashboard from './pages/UserDashboard';
import InstructorCreateCourse from './components/CreateCourse';
import Login from './components/LoginModel';
import Register from './components/RegisterModal';
import PrivateRoute from './routes/PrivateRoutes';
import QuizResult from './components/QuizResult';

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={<CourseList />} />
        <Route path="/Qresult" element={<QuizResult />} />

      
        <Route path="/courses/:id" element={<PrivateRoute><CourseDetails /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><UserDashboard /></PrivateRoute>} />
        <Route path="/admin/create-course" element={<PrivateRoute role="instructor"><InstructorCreateCourse /></PrivateRoute>} />
     
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
