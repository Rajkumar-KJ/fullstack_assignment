const express = require('express');
const router = express.Router();
const { createLesson, getLessonById } = require('../controllers/lessonController');

router.post('/', createLesson);
router.get('/:id', getLessonById);

module.exports = router;
