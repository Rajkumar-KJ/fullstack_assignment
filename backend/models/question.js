
module.exports = (sequelize, DataTypes) => {
  const Question = sequelize.define('Question', {
    quizId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    questionText: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    options: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
    },
    correctAnswer: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Question.associate = (models) => {
    Question.belongsTo(models.Quiz, { foreignKey: 'quizId' });
  };

  return Question;
};
