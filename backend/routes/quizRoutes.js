

const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quizController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/lessons/:lessonId/quiz', authMiddleware, quizController.getQuizByLesson);
router.post('/quizzes/:quizId/submit', authMiddleware, quizController.submitQuiz);

module.exports = router;
