const express = require('express');
const router = express.Router();
const { submitQuiz } = require('../controllers/submissionController');

router.post('/submit', submitQuiz);

module.exports = router;
