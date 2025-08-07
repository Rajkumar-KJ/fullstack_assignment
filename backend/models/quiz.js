
module.exports = (sequelize, DataTypes) => {
  const Quiz = sequelize.define('Quiz', {
    lessonId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      defaultValue: 10,
    },
  });

  Quiz.associate = (models) => {
    Quiz.belongsTo(models.Lesson, { foreignKey: 'lessonId' });
    Quiz.hasMany(models.Question, { foreignKey: 'quizId' });
  };

  return Quiz;
};
