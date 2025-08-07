const { Submission, Question, Quiz } = require('../models');

exports.submitQuiz = async (req, res) => {
  const { quizId, userId, answers } = req.body;

  try {
    const questions = await Question.findAll({ where: { quizId } });

    let score = 0;
    questions.forEach((q) => {
      const userAnswer = answers[q.id];
      if (userAnswer && userAnswer.toLowerCase() === q.correctAnswer.toLowerCase()) {
        score++;
      }
    });

    const submission = await Submission.create({ quizId, userId, score });

    res.json({ message: 'Quiz submitted', score, total: questions.length, submission });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
