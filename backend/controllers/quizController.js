

const { Quiz, Question, Submission, User } = require('../models');

exports.getQuizByLesson = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({
      where: { lessonId: req.params.lessonId },
      include: [{ model: Question }]
    });

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    res.json(quiz);
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body; 
    const { quizId } = req.params;
    const userId = req.user.id;

    const quiz = await Quiz.findByPk(quizId, {
      include: [{ model: Question }]
    });

    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });

    let score = 0;
    quiz.Questions.forEach(q => {
      if (answers[q.id] === q.correctOption) {
        score++;
      }
    });

    const submission = await Submission.create({
      userId,
      quizId,
      score
    });

    res.json({ message: 'Quiz submitted', score, submissionId: submission.id });
  } catch (error) {
    console.error('Error submitting quiz:', error);
    res.status(500).json({ message: 'Submission error' });
  }
};
