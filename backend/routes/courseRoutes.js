
const express = require('express');
const router = express.Router();
const { getAllCourses, createCourse, getCourseById } = require('../controllers/courseController');
const authenticate = require('../middleware/authMiddleware'); 

router.get('/', getAllCourses);
router.post('/', authenticate, createCourse); 
router.get('/:id', getCourseById);

module.exports = router;
